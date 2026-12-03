export type WordMatchGrade = 'exact' | 'close' | 'missed';

export interface EvaluatedWord {
  original: string;
  normalized: string;
  grade: WordMatchGrade;
  heardAs?: string;
}

export type PaceTier = 'slow' | 'natural' | 'fast' | 'unknown';

export interface PronunciationReport {
  score: number; // 0..100
  exactCount: number;
  closeCount: number;
  missedCount: number;
  totalWords: number;
  wpm: number | null;
  paceTier: PaceTier;
  words: EvaluatedWord[];
  missedWords: string[];
}

export function normalizeWordToken(word: string): string {
  return word
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9']/g, '');
}

/** Lightweight phonetic normalization for English near-matches (e.g., there/their, ph/f, double letters) */
function phoneticKey(word: string): string {
  return word
    .replace(/'/g, '')
    .replace(/ph/g, 'f')
    .replace(/ck/g, 'k')
    .replace(/qu/g, 'kw')
    .replace(/wr/g, 'r')
    .replace(/kn/g, 'n')
    .replace(/gh/g, '')
    .replace(/([a-z])\1+/g, '$1')
    .replace(/[aeiouy]+/g, 'a');
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length];
}

function isNearMatch(target: string, candidate: string): boolean {
  if (!target || !candidate) return false;
  if (target === candidate) return true;
  if (target.replace(/'/g, '') === candidate.replace(/'/g, '')) return true;
  const dist = levenshtein(target, candidate);
  if (target.length <= 3) return dist <= 1 && target[0] === candidate[0];
  if (dist <= 1) return true;
  if (target.length >= 5 && dist <= 2 && phoneticKey(target) === phoneticKey(candidate)) {
    return true;
  }
  return false;
}

/**
 * Evaluates spoken transcript against target sentence using order-aware greedy alignment,
 * Levenshtein + phonetic proximity for close hits, and real WPM fluency estimation.
 */
export function evaluatePronunciation(
  expectedText: string,
  spokenText: string,
  elapsedMs?: number
): PronunciationReport {
  const rawExpected = expectedText.trim().split(/\s+/).filter(Boolean);
  const spokenTokens = spokenText
    .trim()
    .split(/\s+/)
    .map(normalizeWordToken)
    .filter(Boolean);

  const usedSpoken = new Set<number>();
  let cursor = 0;

  const words: EvaluatedWord[] = rawExpected.map((original) => {
    const normalized = normalizeWordToken(original);
    if (!normalized) {
      return { original, normalized: '', grade: 'exact' };
    }

    // Search forward window first for exact match, then full unused set
    let exactIdx = -1;
    for (let i = Math.max(0, cursor - 2); i < Math.min(spokenTokens.length, cursor + 6); i++) {
      if (!usedSpoken.has(i) && spokenTokens[i] === normalized) {
        exactIdx = i;
        break;
      }
    }
    if (exactIdx === -1) {
      for (let i = 0; i < spokenTokens.length; i++) {
        if (!usedSpoken.has(i) && spokenTokens[i] === normalized) {
          exactIdx = i;
          break;
        }
      }
    }
    if (exactIdx !== -1) {
      usedSpoken.add(exactIdx);
      cursor = Math.max(cursor, exactIdx + 1);
      return { original, normalized, grade: 'exact', heardAs: spokenTokens[exactIdx] };
    }

    // Check close phonetic/edit-distance match
    let closeIdx = -1;
    for (let i = Math.max(0, cursor - 2); i < Math.min(spokenTokens.length, cursor + 6); i++) {
      if (!usedSpoken.has(i) && isNearMatch(normalized, spokenTokens[i])) {
        closeIdx = i;
        break;
      }
    }
    if (closeIdx === -1) {
      for (let i = 0; i < spokenTokens.length; i++) {
        if (!usedSpoken.has(i) && isNearMatch(normalized, spokenTokens[i])) {
          closeIdx = i;
          break;
        }
      }
    }
    if (closeIdx !== -1) {
      usedSpoken.add(closeIdx);
      cursor = Math.max(cursor, closeIdx + 1);
      return { original, normalized, grade: 'close', heardAs: spokenTokens[closeIdx] };
    }

    return { original, normalized, grade: 'missed' };
  });

  const countable = words.filter((w) => w.normalized.length > 0);
  const exactCount = countable.filter((w) => w.grade === 'exact').length;
  const closeCount = countable.filter((w) => w.grade === 'close').length;
  const missedCount = countable.filter((w) => w.grade === 'missed').length;
  const totalWords = countable.length;

  const weighted = exactCount + closeCount * 0.65;
  const score = totalWords > 0 ? Math.min(100, Math.round((weighted / totalWords) * 100)) : 0;

  let wpm: number | null = null;
  let paceTier: PaceTier = 'unknown';
  if (typeof elapsedMs === 'number' && elapsedMs >= 1200 && spokenTokens.length >= 2) {
    const minutes = elapsedMs / 60_000;
    const rawWpm = Math.round(spokenTokens.length / minutes);
    if (Number.isFinite(rawWpm) && rawWpm >= 25 && rawWpm <= 320) {
      wpm = rawWpm;
      paceTier = wpm < 95 ? 'slow' : wpm <= 160 ? 'natural' : 'fast';
    }
  }

  const missedWords = countable
    .filter((w) => w.grade !== 'exact')
    .map((w) => w.original.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ''))
    .filter((w, idx, arr) => w.length > 0 && arr.indexOf(w) === idx);

  return {
    score,
    exactCount,
    closeCount,
    missedCount,
    totalWords,
    wpm,
    paceTier,
    words,
    missedWords,
  };
}
