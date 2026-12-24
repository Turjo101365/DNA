import React from 'react';
import { Check, Lightbulb, RotateCcw, SkipForward, Trophy, X } from 'lucide-react';
import { currentPart, isFinished, showsHint } from '../quiz/quiz';
import { PARTS } from '../anatomy/parts';
import { TRANSLATIONS } from '../i18n/translations';

/** The question, the result of the last try and the score of the "find the part" quiz */
export default function QuizPanel({ quiz, onSkip, onRestart, onClose, theme = 'dark', language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isLight = theme === 'light';
  const total = quiz.questions.length;
  const finished = isFinished(quiz);
  const target = currentPart(quiz);
  const name = (key) => t.parts[key] || key;
  const muted = isLight ? 'text-slate-600' : 'text-slate-400';
  const button = `flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs cursor-pointer transition-colors ${
    isLight
      ? 'bg-white border-slate-200 text-slate-700 hover:border-cyan-500 hover:text-cyan-700'
      : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500 hover:text-cyan-300'
  }`;

  return (
    <section
      aria-label={t.quiz.title}
      className={`w-[min(22rem,calc(100vw-2rem))] p-4 rounded-2xl border backdrop-blur-xl shadow-2xl ${
        isLight ? 'bg-white/95 border-cyan-500/40 text-slate-800' : 'bg-slate-950/90 border-cyan-500/50 text-slate-100'
      } ${language === 'bn' ? 'font-bangla' : 'font-sans'}`}
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className={`text-xs ${muted}`}>
          {t.quiz.title} · {t.organs[quiz.organ].label} · {Math.min(quiz.index + 1, total)}/{total}
        </span>
        <button onClick={onClose} aria-label={t.quiz.close} title={t.quiz.close} className={`cursor-pointer ${muted} hover:text-cyan-500`}>
          <X className="w-4 h-4" />
        </button>
      </div>

      {finished ? (
        <div>
          <p className="flex items-center gap-2 text-lg font-bold">
            <Trophy className="w-5 h-5 text-amber-500" /> {t.quiz.score} {quiz.score}/{total}
          </p>
          <p className={`mt-1 text-xs ${muted}`}>
            {quiz.missed.length ? `${t.quiz.practise} ${quiz.missed.map(name).join(', ')}` : t.quiz.perfect}
          </p>
        </div>
      ) : (
        <div>
          <p className={`text-xs ${muted}`}>{t.quiz.find}</p>
          <p className="text-lg font-bold leading-snug">{name(target)}</p>
        </div>
      )}

      <p role="status" className="min-h-5 mt-2 text-xs">
        {quiz.last?.right && (
          <span className="flex items-center gap-1 text-emerald-500">
            <Check className="w-3.5 h-3.5 shrink-0" /> {t.quiz.right} {name(quiz.last.key)}
          </span>
        )}
        {quiz.last && !quiz.last.right && (
          <span className={isLight ? 'text-rose-600' : 'text-rose-400'}>
            {t.quiz.wrong} {name(quiz.last.key)}
          </span>
        )}
      </p>
      {!finished && showsHint(quiz) && (
        <p className={`flex gap-1.5 mt-1 text-xs ${isLight ? 'text-amber-700' : 'text-amber-300'}`}>
          <Lightbulb className="w-3.5 h-3.5 shrink-0" /> {PARTS[quiz.organ][target].function}
        </p>
      )}

      <div className="flex gap-2 mt-3">
        {!finished && (
          <button onClick={onSkip} className={button}>
            <SkipForward className="w-3.5 h-3.5" /> {t.quiz.skip}
          </button>
        )}
        <button onClick={onRestart} className={button}>
          <RotateCcw className="w-3.5 h-3.5" /> {t.quiz.restart}
        </button>
      </div>
    </section>
  );
}
