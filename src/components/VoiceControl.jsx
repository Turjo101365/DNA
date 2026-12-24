import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { commandIn } from '../voice/commands';
import { speechRecognition, startListening } from '../voice/listener';
import { TRANSLATIONS } from '../i18n/translations';

const LANGUAGES = { en: 'en-US', bn: 'bn-BD' };

/** The microphone button, with what was heard beside it. onCommand gets the action of commands.js */
export default function VoiceControl({ onCommand, isLight, language }) {
  const t = (TRANSLATIONS[language] || TRANSLATIONS.en).voice;
  const [isListening, setIsListening] = useState(false);
  const [message, setMessage] = useState(null);

  const onCommandRef = useRef(onCommand);
  useEffect(() => {
    onCommandRef.current = onCommand;
  }, [onCommand]);

  useEffect(() => {
    if (!isListening) return undefined;
    const stop = startListening({
      lang: LANGUAGES[language] || LANGUAGES.en,
      onSentence: (sentence) => {
        const action = commandIn(sentence);
        setMessage({ sentence, understood: Boolean(action) });
        if (action === 'STOP_LISTENING') setIsListening(false);
        else if (action) onCommandRef.current(action);
      },
      onStop: (error) => {
        if (!error) return;
        setMessage({ error });
        setIsListening(false);
      }
    });
    return stop;
  }, [isListening, language]);

  // Firefox has no speech recognition
  if (!speechRecognition()) return null;

  const toggle = () => {
    setMessage(null);
    setIsListening((prev) => !prev);
  };

  const Icon = isListening ? Mic : MicOff;
  const text = message?.error
    ? t.errors[message.error] || t.errors.other
    : message
      ? `“${message.sentence}”${message.understood ? '' : ` — ${t.unknown}`}`
      : t.examples;

  return (
    <div className="relative">
      <button
        onClick={toggle}
        aria-pressed={isListening}
        title={t.toggle}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs backdrop-blur-md cursor-pointer transition-colors ${
          isListening
            ? isLight
              ? 'bg-rose-50 border-rose-500 text-rose-700'
              : 'bg-rose-950/80 border-rose-400 text-rose-200'
            : isLight
              ? 'bg-white/90 border-slate-200 text-slate-700 hover:border-cyan-500'
              : 'bg-slate-950/80 border-slate-700 text-slate-300 hover:border-cyan-500'
        }`}
      >
        <Icon className={`w-3.5 h-3.5 ${isListening ? 'animate-pulse' : ''}`} /> {isListening ? t.listening : t.title}
      </button>
      {(isListening || message?.error) && (
        <p
          role="status"
          className={`absolute right-full top-0 mr-2 pointer-events-none w-max max-w-60 px-3 py-1.5 rounded-xl border text-xs backdrop-blur-md ${
            isLight ? 'bg-white/95 border-slate-200 text-slate-700' : 'bg-slate-950/90 border-slate-700 text-slate-300'
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
