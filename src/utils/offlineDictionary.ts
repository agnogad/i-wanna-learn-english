import type { Level, VocabItem } from '../types';
import { ALL_VOCABULARY } from '../data/vocabulary';
import {
  IDIOMS_AND_COLLOCATIONS,
  IRREGULAR_VERBS,
  PHRASAL_VERBS,
} from '../data/referenceDesk';
import { WORD_FAMILIES } from '../data/wordFamilies';

export interface WordLookupResult {
  found: boolean;
  query: string;
  word: string;
  ipa: string;
  pos: VocabItem['pos'];
  level: Level;
  definition: string;
  example: string;
  source: 'custom' | 'vocab' | 'irregular' | 'phrasal' | 'idiom' | 'family' | 'unknown';
  existingVocabId?: string;
}

interface IndexedEntry {
  word: string;
  ipa: string;
  pos: VocabItem['pos'];
  level: Level;
  definition: string;
  example: string;
  source: WordLookupResult['source'];
  existingVocabId?: string;
}

let cachedStaticIndex: Map<string, IndexedEntry> | null = null;

function cleanToken(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^[^a-z]+|[^a-z'-]+$/gi, '')
    .replace(/'s$|’s$/i, '')
    .trim();
}

function getStaticIndex(): Map<string, IndexedEntry> {
  if (cachedStaticIndex) return cachedStaticIndex;
  const map = new Map<string, IndexedEntry>();

  const put = (key: string, entry: IndexedEntry) => {
    const norm = cleanToken(key);
    if (!norm || map.has(norm)) return;
    map.set(norm, entry);
  };

  // 1. Primary curated vocabulary bank
  for (const item of ALL_VOCABULARY) {
    const entry: IndexedEntry = {
      word: item.word,
      ipa: item.ipa,
      pos: item.pos,
      level: item.level,
      definition: item.definition,
      example: item.example,
      source: 'vocab',
      existingVocabId: item.id,
    };
    put(item.word, entry);
  }

  // 2. Irregular verbs (index base, past, participle forms)
  for (const v of IRREGULAR_VERBS) {
    const forms = [v.base, v.past, v.participle]
      .flatMap((f) => f.split('/'))
      .map((f) => f.replace(/\([^)]*\)/g, '').trim())
      .filter(Boolean);
    const entry: IndexedEntry = {
      word: v.base,
      ipa: `${v.base} · ${v.past} · ${v.participle}`,
      pos: 'verb',
      level: 'intermediate',
      definition: `${v.meaning} (Irregular verb: ${v.base} → ${v.past} → ${v.participle})`,
      example: v.example,
      source: 'irregular',
    };
    for (const form of forms) {
      put(form, entry);
    }
  }

  // 3. Word families (index noun, verb, adjective, adverb derivatives)
  for (const fam of WORD_FAMILIES) {
    const familyForms = [fam.noun, fam.verb, fam.adjective, fam.adverb]
      .filter((f): f is string => Boolean(f && f !== '—'))
      .join(' · ');
    const variants: { form?: string; pos: VocabItem['pos'] }[] = [
      { form: fam.noun, pos: 'noun' },
      { form: fam.verb, pos: 'verb' },
      { form: fam.adjective, pos: 'adj' },
      { form: fam.adverb, pos: 'adv' },
    ];
    for (const v of variants) {
      if (!v.form || v.form === '—') continue;
      const cleanForm = v.form.replace(/\([^)]*\)/g, '').split('/')[0].trim();
      put(cleanForm, {
        word: cleanForm,
        ipa: `Root: ${fam.root}`,
        pos: v.pos,
        level: fam.level,
        definition: `Word family of “${fam.root}” (${familyForms}).`,
        example: fam.example,
        source: 'family',
      });
    }
  }

  // 4. Phrasal verbs & idioms (index full phrase for multi-word queries)
  for (const pv of PHRASAL_VERBS) {
    put(pv.verb, {
      word: pv.verb,
      ipa: 'phrasal verb',
      pos: 'phrase',
      level: pv.level,
      definition: pv.meaning,
      example: pv.example,
      source: 'phrasal',
    });
  }

  for (const idm of IDIOMS_AND_COLLOCATIONS) {
    put(idm.expression, {
      word: idm.expression,
      ipa: 'expression',
      pos: 'phrase',
      level: idm.level,
      definition: idm.meaning,
      example: idm.example,
      source: 'idiom',
    });
  }

  cachedStaticIndex = map;
  return map;
}

function generateCandidates(cleaned: string): string[] {
  const candidates: string[] = [cleaned];
  if (cleaned.length <= 3) return candidates;

  // Common English inflectional & derivational reductions
  if (cleaned.endsWith('ies') && cleaned.length > 4) {
    candidates.push(`${cleaned.slice(0, -3)}y`);
  }
  if (cleaned.endsWith('ied') && cleaned.length > 4) {
    candidates.push(`${cleaned.slice(0, -3)}y`);
  }
  if (cleaned.endsWith('ves') && cleaned.length > 4) {
    candidates.push(`${cleaned.slice(0, -3)}f`, `${cleaned.slice(0, -3)}fe`);
  }
  if (cleaned.endsWith('es') && cleaned.length > 4) {
    candidates.push(cleaned.slice(0, -2), cleaned.slice(0, -1));
  }
  if (cleaned.endsWith('s') && !cleaned.endsWith('ss')) {
    candidates.push(cleaned.slice(0, -1));
  }
  if (cleaned.endsWith('ing') && cleaned.length > 5) {
    const stem = cleaned.slice(0, -3);
    candidates.push(stem, `${stem}e`);
    if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      candidates.push(stem.slice(0, -1));
    }
  }
  if (cleaned.endsWith('ed') && cleaned.length > 4) {
    const stem = cleaned.slice(0, -2);
    candidates.push(stem, `${stem}e`, cleaned.slice(0, -1));
    if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      candidates.push(stem.slice(0, -1));
    }
  }
  if (cleaned.endsWith('ly') && cleaned.length > 4) {
    const stem = cleaned.slice(0, -2);
    candidates.push(stem);
    if (stem.endsWith('i')) candidates.push(`${stem.slice(0, -1)}y`);
  }
  if (cleaned.endsWith('er') && cleaned.length > 4) {
    const stem = cleaned.slice(0, -2);
    candidates.push(stem, `${stem}e`);
    if (stem.endsWith('i')) candidates.push(`${stem.slice(0, -1)}y`);
  }
  if (cleaned.endsWith('est') && cleaned.length > 5) {
    const stem = cleaned.slice(0, -3);
    candidates.push(stem, `${stem}e`);
    if (stem.endsWith('i')) candidates.push(`${stem.slice(0, -1)}y`);
  }

  return Array.from(new Set(candidates));
}

export function lookupWordOffline(
  rawWord: string,
  customVocab: VocabItem[] = [],
  contextSentence = ''
): WordLookupResult {
  const cleaned = cleanToken(rawWord);
  const candidates = generateCandidates(cleaned);

  // Check user's custom vocabulary first
  for (const candidate of candidates) {
    const custom = customVocab.find((item) => cleanToken(item.word) === candidate);
    if (custom) {
      return {
        found: true,
        query: cleaned || rawWord,
        word: custom.word,
        ipa: custom.ipa,
        pos: custom.pos,
        level: custom.level,
        definition: custom.definition,
        example: custom.example,
        source: 'custom',
        existingVocabId: custom.id,
      };
    }
  }

  // Check built-in offline lexicon
  const index = getStaticIndex();
  for (const candidate of candidates) {
    const hit = index.get(candidate);
    if (hit) {
      return {
        found: true,
        query: cleaned || rawWord,
        ...hit,
      };
    }
  }

  return {
    found: false,
    query: cleaned || rawWord,
    word: cleaned || rawWord.trim(),
    ipa: '',
    pos: 'noun',
    level: 'intermediate',
    definition: '',
    example: contextSentence,
    source: 'unknown',
  };
}

const customVocabSetCache = new WeakMap<VocabItem[], Set<string>>();

function getCustomVocabSet(customVocab: VocabItem[]): Set<string> | null {
  if (customVocab.length === 0) return null;
  let cached = customVocabSetCache.get(customVocab);
  if (!cached) {
    cached = new Set<string>();
    for (const item of customVocab) {
      const token = cleanToken(item.word);
      if (token) cached.add(token);
    }
    customVocabSetCache.set(customVocab, cached);
  }
  return cached;
}

export function isWordInOfflineDictionary(rawWord: string, customVocab: VocabItem[] = []): boolean {
  const cleaned = cleanToken(rawWord);
  if (cleaned.length < 3) return false;
  const candidates = generateCandidates(cleaned);
  const index = getStaticIndex();
  for (const c of candidates) {
    if (index.has(c)) return true;
  }
  const customSet = getCustomVocabSet(customVocab);
  if (customSet) {
    for (const c of candidates) {
      if (customSet.has(c)) return true;
    }
  }
  return false;
}
