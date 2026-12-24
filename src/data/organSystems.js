import { Heart, Brain, Wind, Activity, Dna } from 'lucide-react';

export const ORGAN_SYSTEMS = [
  {
    id: 'HEART',
    defaultLabel: 'HEART',
    defaultSub: 'Cardiovascular',
    icon: Heart,
    color: 'text-rose-500',
    activeBg: 'bg-rose-950/80 border-rose-500 text-white',
    activeBgLight: 'bg-rose-50 border-rose-500 text-rose-900'
  },
  {
    id: 'BRAIN',
    defaultLabel: 'BRAIN',
    defaultSub: 'Neural Synapses',
    icon: Brain,
    color: 'text-purple-500',
    activeBg: 'bg-purple-950/80 border-purple-500 text-white',
    activeBgLight: 'bg-purple-50 border-purple-500 text-purple-900'
  },
  {
    id: 'LUNGS',
    defaultLabel: 'LUNGS',
    defaultSub: 'Respiratory',
    icon: Wind,
    color: 'text-cyan-500',
    activeBg: 'bg-cyan-950/80 border-cyan-500 text-white',
    activeBgLight: 'bg-cyan-50 border-cyan-500 text-cyan-900'
  },
  {
    id: 'VISCERAL',
    defaultLabel: 'VISCERA',
    defaultSub: 'Digestive & Renal',
    icon: Activity,
    color: 'text-amber-500',
    activeBg: 'bg-amber-950/80 border-amber-500 text-white',
    activeBgLight: 'bg-amber-50 border-amber-500 text-amber-900'
  },
  {
    id: 'DNA',
    defaultLabel: 'DNA HELIX',
    defaultSub: 'Genomic Code',
    icon: Dna,
    color: 'text-emerald-500',
    activeBg: 'bg-emerald-950/80 border-emerald-500 text-white',
    activeBgLight: 'bg-emerald-50 border-emerald-500 text-emerald-900'
  }
];
