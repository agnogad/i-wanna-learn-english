let cachedVoices: SpeechSynthesisVoice[] = [];
let defaultSpeechAccent: 'en-US' | 'en-GB' = 'en-US';
let defaultSpeechRate = 0.95;

export function setDefaultSpeechPreferences(prefs: {
  accent?: 'en-US' | 'en-GB';
  rate?: number;
}): void {
  if (prefs.accent) defaultSpeechAccent = prefs.accent;
  if (typeof prefs.rate === 'number' && prefs.rate >= 0.5 && prefs.rate <= 1.5) {
    defaultSpeechRate = prefs.rate;
  }
}

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function pickEnglishVoice(accent: 'en-US' | 'en-GB' = defaultSpeechAccent): SpeechSynthesisVoice | null {
  const voices = loadVoices();
  if (voices.length === 0) return null;

  const exact = voices.find(
    (v) => v.lang.toLowerCase() === accent.toLowerCase() && (v.localService || v.name.includes('Google') || v.name.includes('Natural'))
  );
  if (exact) return exact;

  const langMatch = voices.find((v) => v.lang.toLowerCase().startsWith(accent.toLowerCase()));
  if (langMatch) return langMatch;

  const anyEnglish = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  return anyEnglish || null;
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  options?: {
    rate?: number;
    accent?: 'en-US' | 'en-GB';
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): void {
  if (!isSpeechSupported()) {
    options?.onError?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const accent = options?.accent ?? defaultSpeechAccent;
  utterance.lang = accent;
  utterance.rate = options?.rate ?? defaultSpeechRate;
  utterance.pitch = 1;

  const voice = pickEnglishVoice(accent);
  if (voice) {
    utterance.voice = voice;
  }

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () => options?.onError?.();

  window.speechSynthesis.speak(utterance);
}

