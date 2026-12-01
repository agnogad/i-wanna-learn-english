export interface NeuralVoiceModel {
  id: string;
  name: string;
  accent: 'en-US' | 'en-GB';
  accentLabel: string;
  gender: 'Female' | 'Male';
  quality: 'Fast' | 'Studio' | 'Ultra';
  sizeLabel: string;
  approxMb: number;
  style: string;
  recommended?: boolean;
}

export const NEURAL_VOICE_MODELS: NeuralVoiceModel[] = [
  {
    id: 'en_US-lessac-medium',
    name: 'Lessac',
    accent: 'en-US',
    accentLabel: 'American (US)',
    gender: 'Female',
    quality: 'Studio',
    sizeLabel: '~63 MB',
    approxMb: 63,
    style: 'Warm, crisp studio narrator — balanced everyday clarity',
    recommended: true,
  },
  {
    id: 'en_US-hfc_female-medium',
    name: 'Clara',
    accent: 'en-US',
    accentLabel: 'American (US)',
    gender: 'Female',
    quality: 'Studio',
    sizeLabel: '~63 MB',
    approxMb: 63,
    style: 'Natural conversational cadence for dialogues & shadowing',
  },
  {
    id: 'en_US-ryan-medium',
    name: 'Ryan',
    accent: 'en-US',
    accentLabel: 'American (US)',
    gender: 'Male',
    quality: 'Studio',
    sizeLabel: '~63 MB',
    approxMb: 63,
    style: 'Articulate male American voice with clear consonant release',
  },
  {
    id: 'en_US-amy-low',
    name: 'Amy Lite',
    accent: 'en-US',
    accentLabel: 'American (US)',
    gender: 'Female',
    quality: 'Fast',
    sizeLabel: '~18 MB',
    approxMb: 18,
    style: 'Lightweight fast-download model ideal for mobile storage',
  },
  {
    id: 'en_US-lessac-high',
    name: 'Lessac HD',
    accent: 'en-US',
    accentLabel: 'American (US)',
    gender: 'Female',
    quality: 'Ultra',
    sizeLabel: '~114 MB',
    approxMb: 114,
    style: 'Highest-fidelity neural prosody for long reading passages',
  },
  {
    id: 'en_GB-cori-medium',
    name: 'Cori',
    accent: 'en-GB',
    accentLabel: 'British (UK)',
    gender: 'Female',
    quality: 'Studio',
    sizeLabel: '~63 MB',
    approxMb: 63,
    style: 'Modern Southern British English with crisp, natural phrasing',
    recommended: true,
  },
  {
    id: 'en_GB-alba-medium',
    name: 'Alba',
    accent: 'en-GB',
    accentLabel: 'British (UK)',
    gender: 'Female',
    quality: 'Studio',
    sizeLabel: '~63 MB',
    approxMb: 63,
    style: 'Expressive Scottish-British narrator with smooth rhythm',
  },
  {
    id: 'en_GB-alan-medium',
    name: 'Alan',
    accent: 'en-GB',
    accentLabel: 'British (UK)',
    gender: 'Male',
    quality: 'Studio',
    sizeLabel: '~63 MB',
    approxMb: 63,
    style: 'Calm, classic British male tone suited for formal & C1/C2 audio',
  },
];

export function getNeuralVoiceModel(id?: string): NeuralVoiceModel {
  return NEURAL_VOICE_MODELS.find((m) => m.id === id) ?? NEURAL_VOICE_MODELS[0];
}
