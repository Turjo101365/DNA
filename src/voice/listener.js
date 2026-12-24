export const speechRecognition = () => globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition || null;

const RESTART_AFTER = 300;

/**
 * Listens until it is stopped. Browsers end a recognition after a silence, so it is started again then.
 * onSentence gets every finished sentence; onStop gets the error that ended the listening, or null.
 */
export const startListening = ({ Recognition = speechRecognition(), lang, onSentence, onStop }) => {
  const recognition = new Recognition();
  recognition.lang = lang;
  recognition.continuous = true;
  recognition.interimResults = false;

  let active = true;
  let timer = null;

  const stop = (error = null) => {
    if (!active) return;
    active = false;
    clearTimeout(timer);
    recognition.abort();
    onStop(error);
  };

  recognition.onresult = (event) => {
    for (let i = event.resultIndex; active && i < event.results.length; i++) {
      if (event.results[i].isFinal) onSentence(event.results[i][0].transcript.trim());
    }
  };
  recognition.onerror = ({ error }) => {
    // Silence is normal; without permission, a microphone or a connection it makes no sense to go on
    if (error !== 'no-speech' && error !== 'aborted') stop(error);
  };
  recognition.onend = () => {
    if (active) timer = setTimeout(() => recognition.start(), RESTART_AFTER);
  };

  recognition.start();
  return () => stop();
};
