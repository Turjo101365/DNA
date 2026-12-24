/**
 * What can be said, in the order in which it is looked for: "stop spinning" comes before "spin".
 * A phrase matches whole words; Bangla words also match with an ending ("হৃদপিণ্ডের").
 */
const COMMANDS = [
  { action: 'STOP_LISTENING', phrases: ['stop listening', 'mic off', 'মাইক বন্ধ', 'শোনা বন্ধ'] },
  { action: 'LABELS_OFF', phrases: ['hide labels', 'hide the labels', 'hide names', 'hide the names', 'labels off', 'নাম লুকা', 'নাম বন্ধ', 'নাম সরা'] },
  { action: 'LABELS_ON', phrases: ['labels', 'show names', 'show the names', 'নাম দেখা', 'নাম দেখি'] },
  { action: 'ZOOM_IN', phrases: ['zoom in', 'bigger', 'closer', 'জুম ইন', 'বড় কর', 'কাছে আন'] },
  { action: 'ZOOM_OUT', phrases: ['zoom out', 'smaller', 'জুম আউট', 'ছোট কর', 'দূরে নাও'] },
  { action: 'SPIN_OFF', phrases: ['stop', 'pause', 'hold still', 'থাম', 'ঘোরা বন্ধ'] },
  { action: 'SPIN_ON', phrases: ['spin', 'rotate', 'turn around', 'ঘোর', 'ঘুর'] },
  { action: 'RESET', phrases: ['reset', 'center', 'centre', 'রিসেট', 'আগের মত', 'শুরুর মত'] },
  { action: 'QUIZ', phrases: ['quiz', 'কুইজ'] },
  { action: 'HEART', phrases: ['heart', 'হৃদপিণ্ড', 'হৃৎপিণ্ড', 'হার্ট'] },
  { action: 'BRAIN', phrases: ['brain', 'মস্তিষ্ক', 'মগজ', 'ব্রেইন', 'ব্রেন'] },
  { action: 'LUNGS', phrases: ['lung', 'lungs', 'ফুসফুস'] },
  { action: 'VISCERAL', phrases: ['liver', 'stomach', 'kidney', 'kidneys', 'viscera', 'visceral', 'digestive', 'যকৃৎ', 'লিভার', 'পাকস্থলী', 'কিডনি', 'বৃক্ক'] },
  { action: 'DNA', phrases: ['dna', 'd n a', 'helix', 'ডিএনএ', 'ডি এন এ'] }
];

/** Longer sentences are people talking to each other, not to the simulator */
const MAX_WORDS = 7;

const NEGATIONS = /\b(don't|dont|do not|not)\b/;

const simplify = (text) =>
  text
    .normalize('NFC') // the Bangla letters য়, ড় and ঢ় can be written in two ways
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[^\p{L}\p{M}\p{N}' ]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const PATTERNS = COMMANDS.map(({ action, phrases }) => ({
  action,
  starts: phrases.map((phrase) => {
    const isBangla = /[\u0980-\u09ff]/.test(phrase);
    return ` ${simplify(phrase)}${isBangla ? '' : ' '}`;
  })
}));

/** The action that a spoken sentence asks for, or null */
export const commandIn = (sentence) => {
  const text = simplify(sentence);
  if (!text || text.split(' ').length > MAX_WORDS || NEGATIONS.test(text)) return null;
  const padded = ` ${text} `;
  return PATTERNS.find(({ starts }) => starts.some((start) => padded.includes(start)))?.action ?? null;
};
