import type { TtsEngine } from '../types';
import { isNeuralTtsSupported, synthesizeNeuralSpeech } from './neuralTts';

let cachedVoices: SpeechSynthesisVoice[] = [];
let defaultSpeechAccent: 'en-US' | 'en-GB' = 'en-US';
let defaultSpeechRate = 0.95;
let defaultTtsEngine: TtsEngine = 'browser';
let defaultNeuralVoiceId = 'en_US-lessac-medium';
let defaultBrowserVoiceName = '';

let activeAudioEl: HTMLAudioElement | null = null;
let speakGeneration = 0;

const voiceListeners = new Set<() => void>();

export function setDefaultSpeechPreferences(prefs: {
  accent?: 'en-US' | 'en-GB';
  rate?: number;
  engine?: TtsEngine;
  neuralVoiceId?: string;
  browserVoiceName?: string;
}): void {
  if (prefs.accent) defaultSpeechAccent = prefs.accent;
  if (typeof prefs.rate === 'number' && prefs.rate >= 0.5 && prefs.rate <= 1.5) {
    defaultSpeechRate = prefs.rate;
  }
  if (prefs.engine === 'browser' || prefs.engine === 'neural') {
    defaultTtsEngine = prefs.engine;
  }
  if (typeof prefs.neuralVoiceId === 'string' && prefs.neuralVoiceId) {
    defaultNeuralVoiceId = prefs.neuralVoiceId;
  }
  if (typeof prefs.browserVoiceName === 'string') {
    defaultBrowserVoiceName = prefs.browserVoiceName;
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
    voiceListeners.forEach((fn) => fn());
  };
}

export function subscribeVoicesChanged(listener: () => void): () => void {
  voiceListeners.add(listener);
  return () => {
    voiceListeners.delete(listener);
  };
}

export function isSpeechSupported(): boolean {
  return (
    (typeof window !== 'undefined' && 'speechSynthesis' in window) ||
    isNeuralTtsSupported()
  );
}

/**
 * Score browser voices so natural/neural/enhanced voices automatically float to the top.
 */
function scoreVoiceNaturalness(voice: SpeechSynthesisVoice): number {
  const n = voice.name.toLowerCase();
  let score = 0;
  if (n.includes('natural')) score += 60;
  if (n.includes('neural')) score += 55;
  if (n.includes('online')) score += 45;
  if (n.includes('premium') || n.includes('enhanced')) score += 40;
  if (n.includes('google')) score += 35;
  if (n.includes('siri') || n.includes('aria') || n.includes('jenny') || n.includes('guy') || n.includes('sonia') || n.includes('libby')) score += 30;
  if (n.includes('samantha') || n.includes('daniel') || n.includes('karen') || n.includes('serena') || n.includes('ava') || n.includes('allison')) score += 22;
  if (n.includes('compact') || n.includes('espeak') || n.includes('eloquence')) score -= 25;
  if (voice.localService) score += 6;
  return score;
}

export function getAvailableEnglishVoices(): SpeechSynthesisVoice[] {
  const voices = loadVoices().filter((v) => v.lang.toLowerCase().startsWith('en'));
  return [...voices].sort((a, b) => {
    const diff = scoreVoiceNaturalness(b) - scoreVoiceNaturalness(a);
    if (diff !== 0) return diff;
    return a.name.localeCompare(b.name);
  });
}

export function pickEnglishVoice(
  accent: 'en-US' | 'en-GB' = defaultSpeechAccent,
  preferredVoiceName: string = defaultBrowserVoiceName
): SpeechSynthesisVoice | null {
  const voices = getAvailableEnglishVoices();
  if (voices.length === 0) return null;

  if (preferredVoiceName) {
    const manual = voices.find((v) => v.name === preferredVoiceName);
    if (manual) return manual;
  }

  const target = accent.toLowerCase();
  const exactMatches = voices.filter((v) => v.lang.toLowerCase().replace('_', '-') === target);
  if (exactMatches.length > 0) return exactMatches[0];

  const prefixMatches = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith(target));
  if (prefixMatches.length > 0) return prefixMatches[0];

  return voices[0] ?? null;
}

export function stopSpeaking(): void {
  speakGeneration += 1;
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function speakWithBrowser(
  text: string,
  options?: {
    rate?: number;
    accent?: 'en-US' | 'en-GB';
    browserVoiceName?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onError?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const accent = options?.accent ?? defaultSpeechAccent;
  utterance.lang = accent;
  utterance.rate = options?.rate ?? defaultSpeechRate;
  utterance.pitch = 1;

  const voice = pickEnglishVoice(accent, options?.browserVoiceName ?? defaultBrowserVoiceName);
  if (voice) {
    utterance.voice = voice;
  }

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () => options?.onError?.();

  window.speechSynthesis.speak(utterance);
}

export function speakText(
  text: string,
  options?: {
    rate?: number;
    accent?: 'en-US' | 'en-GB';
    engine?: TtsEngine;
    neuralVoiceId?: string;
    browserVoiceName?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): void {
  const clean = text.trim();
  if (!clean) return;

  stopSpeaking();
  const gen = speakGeneration;
  const engine = options?.engine ?? defaultTtsEngine;
  const rate = options?.rate ?? defaultSpeechRate;

  if (engine === 'neural' && isNeuralTtsSupported()) {
    const voiceId = options?.neuralVoiceId ?? defaultNeuralVoiceId;

    void (async () => {
      try {
        const audioUrl = await synthesizeNeuralSpeech(clean, voiceId);
        // Abort if user clicked another word or stopped while synthesizing
        if (gen !== speakGeneration) return;

        const audio = new Audio(audioUrl);
        audio.playbackRate = Math.max(0.6, Math.min(1.4, rate));
        // Keep natural vocal timbre when playback speed changes
        (audio as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;

        activeAudioEl = audio;
        audio.onplay = () => {
          if (gen === speakGeneration) options?.onStart?.();
        };
        audio.onended = () => {
          if (activeAudioEl === audio) activeAudioEl = null;
          if (gen === speakGeneration) options?.onEnd?.();
        };
        audio.onerror = () => {
          if (activeAudioEl === audio) activeAudioEl = null;
          if (gen === speakGeneration) {
            // Fall back to browser voice if playback fails
            speakWithBrowser(clean, options);
          }
        };

        await audio.play();
      } catch {
        if (gen !== speakGeneration) return;
        // Seamless fallback to browser speech synthesis so clicking Listen never fails silently
        speakWithBrowser(clean, options);
      }
    })();
    return;
  }

  speakWithBrowser(clean, options);
}
