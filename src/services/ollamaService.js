import { readNdjsonStream } from './ndjson';
export { OFFLINE_ORGAN_KNOWLEDGE, getOfflineOrganKnowledge } from './offlineKnowledge';
export { ORGAN_PROMPT_MAP, buildSystemPrompt } from './organPrompts';
export { readNdjsonStream } from './ndjson';

/**
 * Ollama Service for Human Bio-Simulator 3D
 * Handles communication with local Ollama API, streaming token decoding,
 * active organ context injection, and built-in offline anatomical knowledge fallback.
 */

export const DEFAULT_OLLAMA_ENDPOINT = '/api/ollama';
export const DIRECT_OLLAMA_ENDPOINT = 'http://localhost:11434';
export const DEFAULT_MODEL = 'llama3.2:3b';

/**
 * Check if Ollama is running and retrieve list of downloaded models
 */
export async function fetchOllamaModels(endpoint = DEFAULT_OLLAMA_ENDPOINT) {
  const tryFetch = async (url) => {
    const cleanUrl = url.replace(/\/+$/, '');
    const res = await fetch(`${cleanUrl}/api/tags`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(3500)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return (data.models || []).map((m) => m.name);
  };

  try {
    const models = await tryFetch(endpoint);
    return { ok: true, models, activeEndpoint: endpoint };
  } catch (err) {
    // If proxied path failed, try direct localhost
    if (endpoint === DEFAULT_OLLAMA_ENDPOINT) {
      try {
        const directModels = await tryFetch(DIRECT_OLLAMA_ENDPOINT);
        return { ok: true, models: directModels, activeEndpoint: DIRECT_OLLAMA_ENDPOINT };
      } catch (directErr) {
        return { ok: false, models: [], error: err.message || 'Ollama offline' };
      }
    }
    return { ok: false, models: [], error: err.message || 'Ollama offline' };
  }
}

/**
 * Stream chat completion from Ollama
 */
export async function streamOllamaChat({
  endpoint = DEFAULT_OLLAMA_ENDPOINT,
  model = DEFAULT_MODEL,
  messages = [],
  systemPrompt = '',
  onToken,
  signal
}) {
  const cleanEndpoint = endpoint.replace(/\/+$/, '');

  // Prepend system prompt if not present
  const fullMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map((m) => ({ role: m.role, content: m.content }))
  ];

  const payload = {
    model: model,
    messages: fullMessages,
    stream: true,
    options: {
      temperature: 0.7,
      top_p: 0.9
    }
  };

  const response = await fetch(`${cleanEndpoint}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
    signal
  });

  if (!response.ok) {
    // If /api/chat is 404, attempt /api/generate fallback
    if (response.status === 404) {
      return streamOllamaGenerate({
        endpoint: cleanEndpoint,
        model,
        prompt: messages[messages.length - 1]?.content || '',
        systemPrompt,
        onToken,
        signal
      });
    }
    const errText = await response.text();
    throw new Error(`Ollama Error (${response.status}): ${errText || response.statusText}`);
  }

  let accumulated = '';
  await readNdjsonStream(response.body, (json) => {
    if (json.message && json.message.content) {
      accumulated += json.message.content;
      if (onToken) onToken(json.message.content, accumulated);
    }
    return json.done === true;
  });

  return accumulated;
}

/**
 * Fallback to /api/generate if needed
 */
async function streamOllamaGenerate({ endpoint, model, prompt, systemPrompt, onToken, signal }) {
  const response = await fetch(`${endpoint}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      prompt,
      system: systemPrompt,
      stream: true
    }),
    signal
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Ollama Error (${response.status}): ${errText || response.statusText}`);
  }

  let accumulated = '';
  await readNdjsonStream(response.body, (json) => {
    if (json.response) {
      accumulated += json.response;
      if (onToken) onToken(json.response, accumulated);
    }
    return json.done === true;
  });

  return accumulated;
}

