import { BoxItem, ColorTheme } from './types';

export const COLOR_CONFIGS: Record<ColorTheme, { name: string; bg: string; border: string; hover: string; dot: string }> = {
  default: {
    name: 'Neutral',
    bg: 'bg-white',
    border: 'border-stone-200/80',
    hover: 'hover:border-stone-300',
    dot: 'bg-stone-300',
  },
  sage: {
    name: 'Sage',
    bg: 'bg-[#f4f7f4]',
    border: 'border-[#d7e5d8]',
    hover: 'hover:border-[#b8d4bb]',
    dot: 'bg-[#8fad91]',
  },
  lavender: {
    name: 'Lavender',
    bg: 'bg-[#f7f5fa]',
    border: 'border-[#e4def0]',
    hover: 'hover:border-[#cdbfe0]',
    dot: 'bg-[#a394c2]',
  },
  peach: {
    name: 'Peach',
    bg: 'bg-[#fdf7f2]',
    border: 'border-[#fae3d2]',
    hover: 'hover:border-[#f3cbb0]',
    dot: 'bg-[#e59b6f]',
  },
  sky: {
    name: 'Sky',
    bg: 'bg-[#f2f8fc]',
    border: 'border-[#d5e7f5]',
    hover: 'hover:border-[#b4d6ee]',
    dot: 'bg-[#6fa8dc]',
  },
  amber: {
    name: 'Warm',
    bg: 'bg-[#fbf9ee]',
    border: 'border-[#ede7be]',
    hover: 'hover:border-[#dfd399]',
    dot: 'bg-[#c9b448]',
  },
  rose: {
    name: 'Rose',
    bg: 'bg-[#fdf3f5]',
    border: 'border-[#f8d4dc]',
    hover: 'hover:border-[#eeb4c1]',
    dot: 'bg-[#d87b92]',
  }
};

export const INITIAL_PRESET: BoxItem[] = [
  { id: '1', text: 'Serendipity', createdAt: Date.now() - 600000, color: 'lavender' },
  { id: '2', text: 'Simplicity is about subtracting the obvious and adding the meaningful.', createdAt: Date.now() - 500000, color: 'default' },
  { id: '3', text: 'Ephemeral', createdAt: Date.now() - 400000, color: 'sky' },
  { id: '4', text: 'Architecture of thought', createdAt: Date.now() - 300000, color: 'sage' },
  { id: '5', text: 'Luminescence', createdAt: Date.now() - 200000, color: 'peach' },
  { id: '6', text: 'Minimalism', createdAt: Date.now() - 100000, color: 'rose' },
  { id: '7', text: 'Clarity over cleverness', createdAt: Date.now() - 50000, color: 'amber' },
  { id: '8', text: 'Resonance', createdAt: Date.now(), color: 'default' },
];

export const PRESET_BUNDLES: Record<string, string[]> = {
  'Aesthetic Words': [
    'Serendipity', 'Petrichor', 'Luminescence', 'Solitude', 'Ethereal', 'Sonder', 'Aurora', 'Halcyon', 'Effervescence', 'Ineffable'
  ],
  'Design Rules': [
    'Less, but better.',
    'Form follows function.',
    'White space is breathing room.',
    'Consistency creates intuition.',
    'Focus on the core intent.',
    'Contrast brings hierarchy.'
  ],
  'Quick Words': [
    'Apple', 'Zebra', 'Nebula', 'Ocean', 'Mountain', 'Whisper', 'Harmony', 'Velocity', 'Quantum', 'Horizon', 'Breeze', 'Zenith'
  ]
};
