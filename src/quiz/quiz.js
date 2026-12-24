/** The rules of the "find the part" quiz. A round asks for every part of one system once, in a random order. */

export const HINT_AFTER = 2;

const shuffle = (list, random) => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

export const startQuiz = (organ, keys, random = Math.random) => ({
  organ,
  questions: shuffle(keys, random),
  index: 0,
  misses: 0, // wrong tries at the current question
  score: 0, // parts found at the first try
  last: null, // the last try: { key, right }
  missed: [] // parts that were not found at the first try
});

export const isFinished = (quiz) => quiz.index >= quiz.questions.length;

export const currentPart = (quiz) => (isFinished(quiz) ? null : quiz.questions[quiz.index]);

/** The hint appears after two wrong tries */
export const showsHint = (quiz) => quiz.misses >= HINT_AFTER;

const next = (quiz, found) => ({
  ...quiz,
  index: quiz.index + 1,
  misses: 0,
  score: quiz.score + (found && quiz.misses === 0 ? 1 : 0),
  missed: found && quiz.misses === 0 ? quiz.missed : [...quiz.missed, currentPart(quiz)]
});

export const answer = (quiz, key) => {
  if (isFinished(quiz)) return quiz;
  const right = key === currentPart(quiz);
  const last = { key, right };
  return right ? { ...next(quiz, true), last } : { ...quiz, misses: quiz.misses + 1, last };
};

export const skip = (quiz) => (isFinished(quiz) ? quiz : { ...next(quiz, false), last: null });
