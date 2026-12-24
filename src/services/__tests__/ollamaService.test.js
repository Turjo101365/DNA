import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildSystemPrompt, getOfflineOrganKnowledge, readNdjsonStream, streamOllamaChat } from '../ollamaService.js';

/** A Response-like body that delivers the given strings as separate network chunks */
const bodyOf = (chunks) => {
  const enc = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      chunks.forEach((c) => controller.enqueue(enc.encode(c)));
      controller.close();
    },
  });
};

const line = (obj) => JSON.stringify(obj) + '\n';

afterEach(() => vi.unstubAllGlobals());

describe('readNdjsonStream', () => {
  it('joins a JSON line that is split across two chunks', async () => {
    const full = line({ message: { content: 'Hello' } }) + line({ message: { content: ' world' } });
    const cut = full.indexOf('world') - 3;
    const seen = [];
    await readNdjsonStream(bodyOf([full.slice(0, cut), full.slice(cut)]), (o) => seen.push(o.message.content));
    expect(seen).toEqual(['Hello', ' world']);
  });

  it('keeps multi-byte characters that are split across chunks', async () => {
    const bytes = new TextEncoder().encode(line({ response: 'হৃৎপিণ্ড' }));
    const body = new ReadableStream({
      start(c) {
        c.enqueue(bytes.slice(0, 15));
        c.enqueue(bytes.slice(15));
        c.close();
      },
    });
    const seen = [];
    await readNdjsonStream(body, (o) => seen.push(o.response));
    expect(seen).toEqual(['হৃৎপিণ্ড']);
  });

  it('reads a final line that has no trailing newline', async () => {
    const seen = [];
    await readNdjsonStream(bodyOf(['{"a":1}\n{"a":2}']), (o) => seen.push(o.a));
    expect(seen).toEqual([1, 2]);
  });

  it('skips lines that are not JSON and stops when asked', async () => {
    const seen = [];
    await readNdjsonStream(bodyOf(['noise\n{"a":1}\n{"a":2,"done":true}\n{"a":3}\n']), (o) => {
      seen.push(o.a);
      return o.done === true;
    });
    expect(seen).toEqual([1, 2]);
  });
});

describe('streamOllamaChat', () => {
  it('accumulates every token even when chunks break lines', async () => {
    const text = line({ message: { content: 'The ' } }) + line({ message: { content: 'heart' } }) + line({ done: true });
    const chunks = [text.slice(0, 20), text.slice(20, 41), text.slice(41)];
    vi.stubGlobal('fetch', vi.fn(async () => new Response(bodyOf(chunks), { status: 200 })));
    const tokens = [];
    const out = await streamOllamaChat({ endpoint: 'http://x', messages: [{ role: 'user', content: 'hi' }], onToken: (t) => tokens.push(t) });
    expect(out).toBe('The heart');
    expect(tokens).toEqual(['The ', 'heart']);
  });

  it('falls back to /api/generate on 404 and reports its error body', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('not found', { status: 404 }))
      .mockResolvedValueOnce(new Response('model "x" not found', { status: 400 }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(streamOllamaChat({ endpoint: 'http://x/', model: 'x', messages: [{ role: 'user', content: 'hi' }] })).rejects.toThrow(
      'Ollama Error (400): model "x" not found',
    );
    expect(fetchMock.mock.calls[1][0]).toBe('http://x/api/generate');
  });
});

describe('buildSystemPrompt', () => {
  it('names the active organ and its live telemetry', () => {
    const p = buildSystemPrompt('HEART', { heartBpm: 72 });
    expect(p).toContain('Heart (Cardiovascular System)');
    expect(p).toContain('72 BPM');
  });

  it('falls back to the heart for an unknown organ', () => {
    expect(buildSystemPrompt('SPLEEN')).toContain('Heart (Cardiovascular System)');
  });
});

describe('getOfflineOrganKnowledge', () => {
  const bangla = /[\u0980-\u09FF]/;

  it('answers in the language of the question', () => {
    expect(getOfflineOrganKnowledge('What does the kidney do?')).not.toMatch(bangla);
    expect(getOfflineOrganKnowledge('Is the skin an organ?')).not.toMatch(bangla);
    expect(getOfflineOrganKnowledge('kidney er kaj ki')).toMatch(bangla);
    expect(getOfflineOrganKnowledge('কিডনি কী করে?')).toMatch(bangla);
  });

  it('finds the organ in the question', () => {
    const lungs = getOfflineOrganKnowledge('', 'LUNGS');
    expect(getOfflineOrganKnowledge('How do the lungs work?', 'HEART')).toBe(lungs);
  });
});
