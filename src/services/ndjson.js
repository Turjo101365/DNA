/**
 * Read a newline-delimited JSON stream (what Ollama sends when `stream: true`) and call
 * `onObject` with each parsed object. Network chunks do not respect line boundaries, so the
 * unfinished tail of each chunk is kept and joined to the next one instead of being dropped.
 * Return `true` from `onObject` to stop reading early.
 */
export async function readNdjsonStream(body, onObject) {
  const reader = body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  const handle = (line) => {
    if (!line.trim()) return false;
    try {
      return onObject(JSON.parse(line)) === true;
    } catch {
      return false; // not JSON (e.g. a keep-alive); skip it
    }
  };
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();
      for (const line of lines) {
        if (handle(line)) return;
      }
    }
    buffer += decoder.decode();
    handle(buffer);
  } finally {
    reader.releaseLock();
  }
}
