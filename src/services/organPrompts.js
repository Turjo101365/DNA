// Organ Specific System Information
export const ORGAN_PROMPT_MAP = {
  HEART: {
    nameEn: 'Heart (Cardiovascular System)',
    nameBn: 'হৃৎপিণ্ড (কার্ডিওভাসকুলার সিস্টেম)',
    description: 'Muscular organ with 4 chambers (atria & ventricles) pumping oxygenated and deoxygenated blood through systemic and pulmonary circulation.',
    keyTopics: ['Chambers & Valves', 'Cardiac Cycle', 'ECG & Electrical Conduction', 'Coronary Circulation', 'Arrhythmia & Infarction']
  },
  BRAIN: {
    nameEn: 'Brain (Central Nervous System)',
    nameBn: 'মস্তিষ্ক (কেন্দ্রীয় স্নায়ুতন্ত্র)',
    description: 'Master organ with ~86 billion neurons, divided into Cerebrum, Cerebellum, and Brainstem, generating neural oscillations (Alpha, Beta, Theta, Gamma).',
    keyTopics: ['Cerebral Cortex', 'Neurons & Synapses', 'Brain Waves (EEG)', 'Neurotransmitters', 'Memory & Cognition']
  },
  LUNGS: {
    nameEn: 'Lungs (Respiratory System)',
    nameBn: 'ফুসফুস (শ্বসনতন্ত্র)',
    description: 'Paired spongy organs containing ~300-500 million alveoli responsible for oxygen uptake and carbon dioxide expulsion via alveolar capillary membranes.',
    keyTopics: ['Alveolar Gas Exchange', 'Diaphragm & Tidal Volume', 'Bronchial Tree', 'Surfactant', 'Asthma & Pneumonia']
  },
  VISCERAL: {
    nameEn: 'Visceral Organs (Liver, Kidneys, Digestive & Renal)',
    nameBn: 'অভ্যন্তরীণ অঙ্গসমূহ (যকৃত, বৃক্ক/কিডনি, পাকস্থলী)',
    description: 'Vital metabolic, detoxification, and filtration systems including the Liver (bile & metabolism) and Kidneys (nephrons, GFR & fluid balance).',
    keyTopics: ['Nephron Filtration (Kidney)', 'Liver Detoxification & Bile', 'Metabolic Regulation', 'Gastric Digestion', 'Renal Homeostasis']
  },
  DNA: {
    nameEn: 'DNA Helix (Genomic Architecture)',
    nameBn: 'ডিএনএ হেলিক্স (জিনোমিক স্থাপত্য)',
    description: 'Double helix macromolecule composed of nucleotide base pairs (Adenine-Thymine, Guanine-Cytosine) encoding the hereditary blueprint of life.',
    keyTopics: ['Base Pairing & Hydrogen Bonds', 'Transcription & Translation', 'DNA Replication & Helicase', 'Genetic Mutations', 'Epigenetics']
  }
};

/**
 * Build System Prompt with active organ & live telemetry context
 */
export function buildSystemPrompt(activeOrgan = 'HEART', telemetry = {}) {
  const organInfo = ORGAN_PROMPT_MAP[activeOrgan] || ORGAN_PROMPT_MAP.HEART;

  let telemetrySnippet = '';
  if (activeOrgan === 'HEART' && telemetry.heartBpm) {
    telemetrySnippet = `Live Telemetry: Heart Rate is currently simulated at ${telemetry.heartBpm} BPM (beats per minute).`;
  } else if (activeOrgan === 'BRAIN' && telemetry.brainWaveMode) {
    telemetrySnippet = `Live Telemetry: Current simulated Brain Wave State is ${telemetry.brainWaveMode} wave mode.`;
  } else if (activeOrgan === 'LUNGS' && telemetry.lungBreathRate) {
    telemetrySnippet = `Live Telemetry: Respiration Rate is currently ${telemetry.lungBreathRate} breaths per minute.`;
  } else if (activeOrgan === 'DNA') {
    telemetrySnippet = `Live Telemetry: DNA Helix conformation is active in 3D simulator.`;
  }

  return `You are BioAI, an elite Medical & Anatomical Specialist inside the "3D Human Bio-Simulator".
Your mission is to provide deeply informative, accurate, engaging, and clear anatomical, physiological, and medical explanations about human organs and biology.

CURRENT 3D SIMULATOR CONTEXT:
- Active Organ in View: ${organInfo.nameEn} / ${organInfo.nameBn}
- Organ Overview: ${organInfo.description}
- ${telemetrySnippet}

LANGUAGE RULES:
- If the user asks in Bengali (বাংলা) or Banglish, answer comprehensively in natural, beautiful Bengali (বাংলা). Include standard medical terms in brackets when helpful (e.g. নিলয় [Ventricle], অলিন্দ [Atrium], স্নায়ুকোষ [Neuron]).
- If the user asks in English, answer in structured, articulate English.
- If asked about any human organ (Heart, Brain, Lungs, Liver, Kidneys, Stomach, Pancreas, Spleen, Eyes, Ears, Skin, Bones, DNA, etc.), deliver deep, high-value insights.

FORMATTING RULES:
- Use clean Markdown with headers (###), bold key terms, and bullet points.
- Structure your answer with:
  1. 📌 **সংক্ষিপ্ত পরিচিতি / Overview**
  2. 🔬 **শারীরস্থানিক গঠন / Anatomical Structure** (Chambers, tissues, cells, vessels)
  3. ⚡ **শারীরবৃত্তীয় কার্যপদ্ধতি / Physiological Function & Mechanism**
  4. 🩺 **সম্পর্কিত রোগ ও ক্লিনিকাল গুরুত্ব / Common Diseases & Clinical Relevance**
  5. 💡 **আকর্ষণীয় তথ্য / Biological Fast Fact**
- Maintain a warm, encouraging, scientific, and educational tone.`;
}
