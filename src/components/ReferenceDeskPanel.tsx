import React, { useEffect, useMemo, useState } from 'react';
import { BookmarkPlus, Check, CheckCircle2, RotateCcw, Search, Volume2, XCircle } from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level } from '../types';
import {
  IDIOMS_AND_COLLOCATIONS,
  IRREGULAR_VERBS,
  PHRASAL_VERBS,
} from '../data/referenceDesk';
import { MINIMAL_PAIRS, PRONUNCIATION_TRAPS } from '../data/pronunciationLab';
import { WORD_FAMILIES } from '../data/wordFamilies';
import { CONFUSABLE_PAIRS } from '../data/confusables';
import { IPA_PHONEMES } from '../data/phoneticsLab';
import { PhoneticsLabPanel } from './PhoneticsLabPanel';
import { speakText } from '../utils/speech';
import { useI18n } from '../i18n';
import { motion } from 'motion/react';
import { AudioWaveBars, CollapsePanel, NATIVE_SHEET_EASE, TAB_SPRING } from './MotionPrimitives';

export type RefTab =
  | 'irregular'
  | 'phrasal'
  | 'idioms'
  | 'families'
  | 'confusables'
  | 'pronunciation'
  | 'phonetics';

interface ReferenceDeskPanelProps {
  store: AppStore;
  initialTab?: RefTab;
}

type PatternFilter = 'all' | 'AAA' | 'ABB' | 'ABA' | 'ABC';
type PronFilter = 'all' | 'Vowels' | 'Consonants' | 'Word Stress' | 'Traps';

function stripParens(word: string): string {
  return word.replace(/\s*\([^)]*\)/g, '').trim();
}

function matchesVerbForm(input: string, expected: string): boolean {
  const cleanInput = input.trim().toLowerCase().replace(/\s*\([^)]*\)/g, '');
  if (!cleanInput) return false;
  const accepted = expected
    .toLowerCase()
    .replace(/\s*\([^)]*\)/g, '')
    .split('/')
    .map((s) => s.trim());
  return accepted.includes(cleanInput);
}

export const ReferenceDeskPanel: React.FC<ReferenceDeskPanelProps> = ({ store, initialTab }) => {
  const { data, logActivity, addCustomVocab } = store;
  const { t, lang, levelLabel } = useI18n();
  const isTr = lang === 'tr';

  const [tab, setTab] = useState<RefTab>(initialTab ?? 'irregular');

  useEffect(() => {
    if (initialTab) {
      setTab(initialTab);
    }
  }, [initialTab]);
  const [query, setQuery] = useState<string>('');
  const [patternFilter, setPatternFilter] = useState<PatternFilter>('all');
  const [pronFilter, setPronFilter] = useState<PronFilter>('all');
  const [levelFilter, setLevelFilter] = useState<Level | 'all'>('all');
  const [accent, setAccent] = useState<'en-US' | 'en-GB'>(() => data.audioPrefs.accent || 'en-US');
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);

  const playAudio = (key: string, text: string, rate = 0.9) => {
    setSpeakingKey(key);
    speakText(text, {
      accent,
      rate,
      onEnd: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
      onError: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
    });
  };

  // Inline Irregular Verb Quick Drill
  const [drillOpen, setDrillOpen] = useState<boolean>(false);
  const [drillVerbIdx, setDrillVerbIdx] = useState<number>(() =>
    Math.floor(Math.random() * IRREGULAR_VERBS.length)
  );
  const [pastInput, setPastInput] = useState<string>('');
  const [participleInput, setParticipleInput] = useState<string>('');
  const [drillChecked, setDrillChecked] = useState<boolean>(false);
  const [drillStreak, setDrillStreak] = useState<number>(0);

  // Offline Minimal-Pair Ear-Training Quiz
  const earQuizPool = useMemo(
    () => MINIMAL_PAIRS.filter((p) => p.category !== 'Word Stress'),
    []
  );
  const [earOpen, setEarOpen] = useState<boolean>(false);
  const [earIdx, setEarIdx] = useState<number>(() =>
    Math.floor(Math.random() * MINIMAL_PAIRS.filter((p) => p.category !== 'Word Stress').length)
  );
  const [earTargetSide, setEarTargetSide] = useState<'A' | 'B'>(() =>
    Math.random() < 0.5 ? 'A' : 'B'
  );
  const [earPicked, setEarPicked] = useState<'A' | 'B' | null>(null);
  const [earStreak, setEarStreak] = useState<number>(0);

  // Interactive Phrasal Verb & Idiom Meaning Quiz
  const [exprQuizOpen, setExprQuizOpen] = useState<boolean>(false);
  const [exprSeed, setExprSeed] = useState<number>(1);
  const [exprPicked, setExprPicked] = useState<number | null>(null);
  const [exprStreak, setExprStreak] = useState<number>(0);

  // Interactive Word Formation Quiz (Choice or Type mode)
  const [wfQuizOpen, setWfQuizOpen] = useState<boolean>(false);
  const [wfMode, setWfMode] = useState<'choice' | 'type'>('choice');
  const [wfSeed, setWfSeed] = useState<number>(0);
  const [wfChoice, setWfChoice] = useState<string | null>(null);
  const [wfTyped, setWfTyped] = useState<string>('');
  const [wfChecked, setWfChecked] = useState<boolean>(false);
  const [wfStreak, setWfStreak] = useState<number>(0);

  // Interactive Confusable Words Quick Quiz
  const [confQuizOpen, setConfQuizOpen] = useState<boolean>(false);
  const [confSeed, setConfSeed] = useState<number>(0);
  const [confPicked, setConfPicked] = useState<'A' | 'B' | null>(null);
  const [confStreak, setConfStreak] = useState<number>(0);

  const savedWordSet = useMemo(
    () => new Set(data.customVocab.map((w) => w.word.toLowerCase())),
    [data.customVocab]
  );

  const handleSaveReferenceExpression = (
    term: string,
    meaning: string,
    example: string,
    level: Level,
    category: string
  ) => {
    if (savedWordSet.has(term.toLowerCase())) return;
    addCustomVocab({
      id: `custom-v-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      word: term,
      pos: 'phrase',
      ipa: `/${term.toLowerCase()}/`,
      definition: meaning,
      example,
      level,
      category,
    });
    setSaveToast(`Saved “${term}” to your Personal Vocabulary Deck.`);
    window.setTimeout(() => setSaveToast(null), 2800);
  };

  const activeExprQuiz = useMemo(() => {
    if (tab !== 'phrasal' && tab !== 'idioms') return null;
    const pool =
      tab === 'phrasal'
        ? PHRASAL_VERBS.map((p) => ({
            term: p.verb,
            meaning: p.meaning,
            example: p.example,
            meta: `${p.level} · ${p.separable ? 'Separable' : 'Inseparable'}`,
          }))
        : IDIOMS_AND_COLLOCATIONS.map((i) => ({
            term: i.expression,
            meaning: i.meaning,
            example: i.example,
            meta: `${i.level} · ${i.register}`,
          }));
    const targetIdx = (exprSeed * 17 + (tab === 'phrasal' ? 3 : 11)) % pool.length;
    const target = pool[targetIdx];
    const distractors: typeof pool = [];
    let cursor = (targetIdx + 5) % pool.length;
    while (distractors.length < 3 && distractors.length < pool.length - 1) {
      if (cursor !== targetIdx && pool[cursor].meaning !== target.meaning) {
        distractors.push(pool[cursor]);
      }
      cursor = (cursor + 7) % pool.length;
    }
    const combined = [target, ...distractors];
    // Deterministic permutation using exprSeed
    const shift = exprSeed % combined.length;
    const options = [...combined.slice(shift), ...combined.slice(0, shift)];
    const answerIndex = options.findIndex((o) => o.term === target.term);
    return { target, options, answerIndex };
  }, [tab, exprSeed]);

  const handlePickExprOption = (idx: number) => {
    if (exprPicked !== null || !activeExprQuiz) return;
    setExprPicked(idx);
    if (idx === activeExprQuiz.answerIndex) {
      setExprStreak((s) => s + 1);
      logActivity({ xp: 6, minutes: 0.4, questionsAnswered: 1 });
    } else {
      setExprStreak(0);
    }
  };

  const handleNextExprQuiz = () => {
    setExprSeed((s) => s + 1);
    setExprPicked(null);
  };

  const filteredIrregular = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IRREGULAR_VERBS.filter((v) => {
      if (patternFilter !== 'all' && v.pattern !== patternFilter) return false;
      if (!q) return true;
      return (
        v.base.toLowerCase().includes(q) ||
        v.past.toLowerCase().includes(q) ||
        v.participle.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q)
      );
    });
  }, [query, patternFilter]);

  const filteredPhrasal = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PHRASAL_VERBS.filter((p) => {
      if (levelFilter !== 'all' && p.level !== levelFilter) return false;
      if (!q) return true;
      return (
        p.verb.toLowerCase().includes(q) ||
        p.meaning.toLowerCase().includes(q) ||
        p.example.toLowerCase().includes(q)
      );
    });
  }, [query, levelFilter]);

  const filteredIdioms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IDIOMS_AND_COLLOCATIONS.filter((i) => {
      if (levelFilter !== 'all' && i.level !== levelFilter) return false;
      if (!q) return true;
      return (
        i.expression.toLowerCase().includes(q) ||
        i.meaning.toLowerCase().includes(q) ||
        i.register.toLowerCase().includes(q)
      );
    });
  }, [query, levelFilter]);

  const filteredFamilies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORD_FAMILIES.filter((wf) => {
      if (levelFilter !== 'all' && wf.level !== levelFilter) return false;
      if (!q) return true;
      return (
        wf.root.toLowerCase().includes(q) ||
        wf.noun.toLowerCase().includes(q) ||
        wf.verb.toLowerCase().includes(q) ||
        wf.adjective.toLowerCase().includes(q) ||
        wf.adverb.toLowerCase().includes(q) ||
        wf.example.toLowerCase().includes(q)
      );
    });
  }, [query, levelFilter]);

  const filteredConfusables = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONFUSABLE_PAIRS.filter((c) => {
      if (levelFilter !== 'all' && c.level !== levelFilter) return false;
      if (!q) return true;
      return (
        c.wordA.toLowerCase().includes(q) ||
        c.wordB.toLowerCase().includes(q) ||
        c.diffSummary.toLowerCase().includes(q) ||
        c.exampleA.toLowerCase().includes(q) ||
        c.exampleB.toLowerCase().includes(q)
      );
    });
  }, [query, levelFilter]);

  const activeConfusableQuiz = useMemo(() => {
    const pool = filteredConfusables.length > 0 ? filteredConfusables : CONFUSABLE_PAIRS;
    return pool[confSeed % pool.length];
  }, [filteredConfusables, confSeed]);

  const handlePickConfusable = (side: 'A' | 'B') => {
    if (confPicked !== null) return;
    setConfPicked(side);
    if (side === activeConfusableQuiz.answer) {
      setConfStreak((s) => s + 1);
      logActivity({ xp: 6, minutes: 0.4, questionsAnswered: 1 });
    } else {
      setConfStreak(0);
    }
  };

  const handleNextConfusable = () => {
    setConfSeed((s) => s + 1);
    setConfPicked(null);
  };

  const activeWordFamilyQuiz = useMemo(() => {
    const pool = filteredFamilies.length > 0 ? filteredFamilies : WORD_FAMILIES;
    const entry = pool[wfSeed % pool.length];
    const rawForms = [entry.noun, entry.verb, entry.adjective, entry.adverb]
      .flatMap((f) => f.split('/').map((part) => part.trim()))
      .filter((f) => f && f !== '—');
    const unique = Array.from(new Set(rawForms));
    if (!unique.includes(entry.answer)) unique.unshift(entry.answer);
    const shift = (wfSeed + entry.root.length) % Math.max(1, unique.length);
    const options = [...unique.slice(shift), ...unique.slice(0, shift)];
    return { entry, options };
  }, [filteredFamilies, wfSeed]);

  const wfIsCorrect = useMemo(() => {
    if (!wfChecked) return false;
    const expected = activeWordFamilyQuiz.entry.answer.toLowerCase();
    if (wfMode === 'choice') {
      return (wfChoice ?? '').toLowerCase() === expected;
    }
    return wfTyped.trim().toLowerCase() === expected;
  }, [wfChecked, wfMode, wfChoice, wfTyped, activeWordFamilyQuiz.entry.answer]);

  const handlePickWfOption = (opt: string) => {
    if (wfChecked) return;
    setWfChoice(opt);
    setWfChecked(true);
    if (opt.toLowerCase() === activeWordFamilyQuiz.entry.answer.toLowerCase()) {
      setWfStreak((s) => s + 1);
      logActivity({ xp: 8, minutes: 0.5, questionsAnswered: 1 });
    } else {
      setWfStreak(0);
    }
  };

  const handleCheckWfTyped = (e: React.FormEvent) => {
    e.preventDefault();
    if (wfChecked) {
      handleNextWfQuiz();
      return;
    }
    if (!wfTyped.trim()) return;
    setWfChecked(true);
    if (wfTyped.trim().toLowerCase() === activeWordFamilyQuiz.entry.answer.toLowerCase()) {
      setWfStreak((s) => s + 1);
      logActivity({ xp: 8, minutes: 0.5, questionsAnswered: 1 });
    } else {
      setWfStreak(0);
    }
  };

  const handleNextWfQuiz = () => {
    setWfSeed((s) => s + 1);
    setWfChoice(null);
    setWfTyped('');
    setWfChecked(false);
  };

  const filteredMinimalPairs = useMemo(() => {
    if (pronFilter === 'Traps') return [];
    const q = query.trim().toLowerCase();
    return MINIMAL_PAIRS.filter((pair) => {
      if (pronFilter !== 'all' && pair.category !== pronFilter) return false;
      if (!q) return true;
      return (
        pair.wordA.toLowerCase().includes(q) ||
        pair.wordB.toLowerCase().includes(q) ||
        pair.contrast.toLowerCase().includes(q) ||
        pair.tip.toLowerCase().includes(q)
      );
    });
  }, [query, pronFilter]);

  const filteredTraps = useMemo(() => {
    if (pronFilter !== 'all' && pronFilter !== 'Traps') return [];
    const q = query.trim().toLowerCase();
    return PRONUNCIATION_TRAPS.filter((item) => {
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.trap.toLowerCase().includes(q) ||
        item.tip.toLowerCase().includes(q)
      );
    });
  }, [query, pronFilter]);

  const activeEarPair = earQuizPool[earIdx % earQuizPool.length];
  const activeEarWord =
    earTargetSide === 'A' ? stripParens(activeEarPair.wordA) : stripParens(activeEarPair.wordB);

  const handlePlayEarTarget = (rate = 0.88) => {
    speakText(activeEarWord, { accent, rate });
  };

  const handlePickEarSide = (side: 'A' | 'B') => {
    if (earPicked !== null) return;
    setEarPicked(side);
    if (side === earTargetSide) {
      setEarStreak((s) => s + 1);
      logActivity({ xp: 6, minutes: 0.4, questionsAnswered: 1 });
    } else {
      setEarStreak(0);
    }
  };

  const handleNextEarPair = () => {
    let next = Math.floor(Math.random() * earQuizPool.length);
    if (next === earIdx) next = (next + 1) % earQuizPool.length;
    const nextSide: 'A' | 'B' = Math.random() < 0.5 ? 'A' : 'B';
    setEarIdx(next);
    setEarTargetSide(nextSide);
    setEarPicked(null);
    const nextWord =
      nextSide === 'A' ? stripParens(earQuizPool[next].wordA) : stripParens(earQuizPool[next].wordB);
    speakText(nextWord, { accent, rate: 0.88 });
  };

  const activeDrillVerb = IRREGULAR_VERBS[drillVerbIdx % IRREGULAR_VERBS.length];
  const pastOk = drillChecked && matchesVerbForm(pastInput, activeDrillVerb.past);
  const partOk = drillChecked && matchesVerbForm(participleInput, activeDrillVerb.participle);

  const handleCheckDrill = (e: React.FormEvent) => {
    e.preventDefault();
    if (drillChecked) {
      handleNextDrill();
      return;
    }
    setDrillChecked(true);
    const bothRight =
      matchesVerbForm(pastInput, activeDrillVerb.past) &&
      matchesVerbForm(participleInput, activeDrillVerb.participle);
    if (bothRight) {
      setDrillStreak((s) => s + 1);
      logActivity({ xp: 8, minutes: 0.5, questionsAnswered: 1 });
    } else {
      setDrillStreak(0);
    }
  };

  const handleNextDrill = () => {
    let next = Math.floor(Math.random() * IRREGULAR_VERBS.length);
    if (next === drillVerbIdx) next = (next + 1) % IRREGULAR_VERBS.length;
    setDrillVerbIdx(next);
    setPastInput('');
    setParticipleInput('');
    setDrillChecked(false);
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation & Accent Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-rule">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {(
            [
              { id: 'irregular', label: `${t('ref.irregularVerbs')} (${IRREGULAR_VERBS.length})` },
              { id: 'phrasal', label: `${t('ref.phrasalVerbs')} (${PHRASAL_VERBS.length})` },
              { id: 'idioms', label: `${t('ref.idioms')} (${IDIOMS_AND_COLLOCATIONS.length})` },
              { id: 'families', label: `${t('ref.wordFamilies')} (${WORD_FAMILIES.length})` },
              { id: 'confusables', label: `${t('ref.confusables')} (${CONFUSABLE_PAIRS.length})` },
              {
                id: 'pronunciation',
                label: `${t('ref.pronunciation')} (${MINIMAL_PAIRS.length + PRONUNCIATION_TRAPS.length})`,
              },
              {
                id: 'phonetics',
                label: `${isTr ? 'IPA & Konuşma' : 'IPA & Speech'} (${IPA_PHONEMES.length})`,
              },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setQuery('');
                  setExprPicked(null);
                }}
                className={`no-press relative px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                  active
                    ? 'text-paper border-transparent'
                    : 'bg-paper-2 border-rule text-ink-2 hover:border-ink/40'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="ref-tab-pill"
                    transition={TAB_SPRING}
                    className="absolute inset-0 rounded-xl bg-ink shadow-xs"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center p-1 rounded-xl border border-rule bg-paper-2">
            {(['en-US', 'en-GB'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setAccent(code)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors min-h-[30px] ${
                  accent === code ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                }`}
              >
                {code === 'en-US' ? 'US' : 'UK'}
              </button>
            ))}
          </div>

          {tab !== 'phonetics' && (
            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('ref.searchVerb')}
                className="w-full rounded-xl border border-rule bg-paper-2 pl-9 pr-3 py-2 text-sm sm:text-xs text-ink placeholder:text-muted min-h-[40px]"
              />
            </div>
          )}
        </div>
      </div>

      <motion.div
        key={tab}
        initial={{ opacity: 0.01, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: NATIVE_SHEET_EASE }}
      >
      {/* TAB 1: IRREGULAR VERBS */}
      {tab === 'irregular' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: t('ref.allPatterns') },
                  { id: 'AAA', label: 'AAA (cut–cut–cut)' },
                  { id: 'ABB', label: 'ABB (build–built–built)' },
                  { id: 'ABA', label: 'ABA (come–came–come)' },
                  { id: 'ABC', label: 'ABC (write–wrote–written)' },
                ] as const
              ).map((pat) => (
                <button
                  key={pat.id}
                  type="button"
                  onClick={() => setPatternFilter(pat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors min-h-[34px] ${
                    patternFilter === pat.id
                      ? 'border-accent bg-accent-soft text-accent-soft-ink font-semibold'
                      : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                  }`}
                >
                  {pat.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDrillOpen((v) => !v)}
              className="rounded-xl border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 transition-opacity min-h-[38px]"
            >
              {drillOpen ? t('ref.hideDrill') : t('ref.quickDrill')}
            </button>
          </div>

          <CollapsePanel open={drillOpen}>
            <form
              onSubmit={handleCheckDrill}
              className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-muted">
                    Type the Past Simple (V2) and Past Participle (V3) · Pattern {activeDrillVerb.pattern}
                  </p>
                  <div className="flex items-baseline gap-3 mt-1">
                    <h3 className="text-2xl font-bold text-ink">{activeDrillVerb.base}</h3>
                    <span className="text-xs text-muted">{activeDrillVerb.meaning}</span>
                  </div>
                </div>
                <span className="font-mono text-xs text-accent font-medium tabular-nums">
                  Drill streak: {drillStreak}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="irr-v2" className="block text-xs font-semibold text-ink mb-1">
                    Past Simple (V2)
                  </label>
                  <input
                    id="irr-v2"
                    type="text"
                    disabled={drillChecked}
                    value={pastInput}
                    onChange={(e) => setPastInput(e.target.value)}
                    placeholder="e.g., wrote"
                    className="w-full rounded-xl border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted min-h-[42px]"
                  />
                  {drillChecked && (
                    <p className={`mt-1 text-xs font-semibold flex items-center gap-1 ${pastOk ? 'text-ok' : 'text-err'}`}>
                      {pastOk ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      <span>{pastOk ? 'Correct' : `Answer: ${activeDrillVerb.past}`}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="irr-v3" className="block text-xs font-semibold text-ink mb-1">
                    Past Participle (V3)
                  </label>
                  <input
                    id="irr-v3"
                    type="text"
                    disabled={drillChecked}
                    value={participleInput}
                    onChange={(e) => setParticipleInput(e.target.value)}
                    placeholder="e.g., written"
                    className="w-full rounded-xl border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted min-h-[42px]"
                  />
                  {drillChecked && (
                    <p className={`mt-1 text-xs font-semibold flex items-center gap-1 ${partOk ? 'text-ok' : 'text-err'}`}>
                      {partOk ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      <span>{partOk ? 'Correct' : `Answer: ${activeDrillVerb.participle}`}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {drillChecked ? (
                  <p className="text-xs text-ink-2 italic">“{activeDrillVerb.example}”</p>
                ) : (
                  <span className="text-xs text-muted">Press Enter to check (+8 XP for perfect forms)</span>
                )}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleNextDrill}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-3.5 py-2 text-xs font-semibold text-ink hover:border-ink/40 min-h-[40px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Skip</span>
                  </button>
                  <button
                    type="submit"
                    className="btn-meadow rounded-xl px-5 py-2 text-xs font-bold min-h-[40px]"
                  >
                    {drillChecked ? 'Next Verb' : 'Check Forms'}
                  </button>
                </div>
              </div>
            </form>
          </CollapsePanel>

          <div className="overflow-x-auto border-t border-ink">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-rule text-xs font-semibold text-muted">
                  <th className="py-3 pr-4">Base (V1)</th>
                  <th className="py-3 pr-4">Past (V2)</th>
                  <th className="py-3 pr-4">Participle (V3)</th>
                  <th className="py-3 pr-4 hidden md:table-cell">Pattern</th>
                  <th className="py-3 pr-4 hidden sm:table-cell">Meaning & Example</th>
                  <th className="py-3 text-right">Voice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-sm">
                {filteredIrregular.map((v) => (
                  <tr key={v.base} className="hover:bg-paper-2/60 transition-colors">
                    <td className="py-3 pr-4 font-bold text-ink whitespace-nowrap">{v.base}</td>
                    <td className="py-3 pr-4 font-mono text-xs sm:text-sm text-accent font-medium whitespace-nowrap">
                      {v.past}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs sm:text-sm text-ink whitespace-nowrap">
                      {v.participle}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-muted hidden md:table-cell">
                      {v.pattern}
                    </td>
                    <td className="py-3 pr-4 hidden sm:table-cell">
                      <p className="text-xs text-ink-2">{v.meaning}</p>
                      <p className="text-xs text-muted italic mt-0.5">“{v.example}”</p>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          playAudio(
                            `irr-${v.base}`,
                            `${v.base}, ${v.past.replace(/\s*\([^)]*\)/g, '')}, ${v.participle.replace(/\s*\([^)]*\)/g, '')}. ${v.example}`,
                            0.9
                          )
                        }
                        aria-label={`Pronounce ${v.base} forms`}
                        className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-rule bg-paper-2 text-muted hover:text-accent hover:border-accent/50 transition-colors"
                      >
                        {speakingKey === `irr-${v.base}` ? (
                          <AudioWaveBars active className="text-accent" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredIrregular.length === 0 && (
              <div className="py-8 text-center space-y-2">
                <p className="text-xs font-semibold text-ink">{t('ref.noMatches')}</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setPatternFilter('all');
                  }}
                  className="text-xs font-bold text-accent hover:underline"
                >
                  {t('ref.resetFilters')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PHRASAL VERBS */}
      {tab === 'phrasal' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border capitalize transition-colors whitespace-nowrap min-h-[34px] ${
                    levelFilter === lvl
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                  }`}
                >
                  {lvl === 'all' ? t('common.allLevels') : levelLabel(lvl)}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setExprQuizOpen((v) => !v);
                setExprPicked(null);
              }}
              className="rounded-xl border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 transition-opacity min-h-[38px]"
            >
              {exprQuizOpen ? t('ref.hideDrill') : t('ref.quickDrill')}
            </button>
          </div>

          {exprQuizOpen && activeExprQuiz && (
            <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs text-muted capitalize">
                    Phrasal Verb Recall · {activeExprQuiz.target.meta}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-ink mt-0.5">
                    {activeExprQuiz.target.term}
                  </h3>
                </div>
                <span className="font-mono text-xs text-accent font-medium tabular-nums">
                  Quiz streak: {exprStreak}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeExprQuiz.options.map((opt, idx) => {
                  const answered = exprPicked !== null;
                  let style = 'border-rule bg-paper hover:border-ink/50 text-ink';
                  if (answered) {
                    if (idx === activeExprQuiz.answerIndex) {
                      style = 'border-ok bg-ok-soft text-ok-ink font-semibold';
                    } else if (idx === exprPicked) {
                      style = 'border-err bg-err-soft text-err-ink';
                    } else {
                      style = 'border-rule bg-paper opacity-55 text-muted';
                    }
                  }
                  return (
                    <button
                      key={`pq-${opt.term}`}
                      type="button"
                      disabled={answered}
                      onClick={() => handlePickExprOption(idx)}
                      className={`rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${style}`}
                    >
                      <span>{opt.meaning}</span>
                      {answered && idx === activeExprQuiz.answerIndex && (
                        <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                      )}
                      {answered && idx === exprPicked && idx !== activeExprQuiz.answerIndex && (
                        <XCircle className="w-4 h-4 text-err shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {exprPicked !== null && (
                <div className="rounded-xl border border-rule bg-paper p-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display italic text-sm text-ink-2">
                    “{activeExprQuiz.target.example}”
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        speakText(`${activeExprQuiz.target.term}. ${activeExprQuiz.target.example}`, {
                          accent,
                          rate: 0.92,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-accent" />
                      <span>Hear</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextExprQuiz}
                      className="btn-meadow rounded-xl px-4 py-1.5 text-xs font-bold min-h-[36px]"
                    >
                      Next Phrasal Verb
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {saveToast && (
            <p className="text-xs font-semibold text-accent-soft-ink bg-accent-soft rounded-lg px-3.5 py-2">
              {saveToast}
            </p>
          )}

          <div className="border-t border-ink divide-y divide-rule">
            {filteredPhrasal.map((item) => {
              const saved = savedWordSet.has(item.verb.toLowerCase());
              return (
                <article
                  key={item.verb}
                  className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start hover:bg-paper-2/50 px-2 rounded-lg transition-colors"
                >
                  <div className="md:col-span-3">
                    <h3 className="font-display text-lg font-semibold text-ink">{item.verb}</h3>
                    <p className="text-xs text-muted capitalize mt-0.5">
                      {item.level} · {item.separable ? 'Separable' : 'Inseparable'}
                    </p>
                  </div>
                  <div className="md:col-span-7 space-y-1">
                    <p className="text-sm text-ink">{item.meaning}</p>
                    <p className="font-display text-sm text-muted italic">“{item.example}”</p>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end gap-1.5">
                    <button
                      type="button"
                      disabled={saved}
                      onClick={() =>
                        handleSaveReferenceExpression(
                          item.verb,
                          item.meaning,
                          item.example,
                          item.level,
                          'Phrasal Verbs'
                        )
                      }
                      aria-label={saved ? 'Saved in deck' : `Save ${item.verb} to personal deck`}
                      className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold min-h-[36px] transition-colors ${
                        saved
                          ? 'border-accent/35 bg-accent-soft text-accent-soft-ink'
                          : 'border-rule bg-paper-2 text-ink hover:border-ink/40'
                      }`}
                    >
                      {saved ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5 text-accent" />}
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(`${item.verb}. ${item.example}`, { accent, rate: 0.92 })}
                      aria-label={`Pronounce ${item.verb}`}
                      className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border border-rule bg-paper-2 text-muted hover:text-accent hover:border-ink/40 transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: IDIOMS & COLLOCATIONS */}
      {tab === 'idioms' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border capitalize transition-colors whitespace-nowrap min-h-[34px] ${
                    levelFilter === lvl
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                  }`}
                >
                  {lvl === 'all' ? t('common.allLevels') : levelLabel(lvl)}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setExprQuizOpen((v) => !v);
                setExprPicked(null);
              }}
              className="rounded-xl border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 transition-opacity min-h-[38px]"
            >
              {exprQuizOpen ? t('ref.hideDrill') : t('ref.quickDrill')}
            </button>
          </div>

          {exprQuizOpen && activeExprQuiz && (
            <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs text-muted capitalize">
                    Idiom & Collocation Recall · {activeExprQuiz.target.meta}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-ink mt-0.5">
                    {activeExprQuiz.target.term}
                  </h3>
                </div>
                <span className="font-mono text-xs text-accent font-medium tabular-nums">
                  Quiz streak: {exprStreak}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeExprQuiz.options.map((opt, idx) => {
                  const answered = exprPicked !== null;
                  let style = 'border-rule bg-paper hover:border-ink/50 text-ink';
                  if (answered) {
                    if (idx === activeExprQuiz.answerIndex) {
                      style = 'border-ok bg-ok-soft text-ok-ink font-semibold';
                    } else if (idx === exprPicked) {
                      style = 'border-err bg-err-soft text-err-ink';
                    } else {
                      style = 'border-rule bg-paper opacity-55 text-muted';
                    }
                  }
                  return (
                    <button
                      key={`iq-${opt.term}`}
                      type="button"
                      disabled={answered}
                      onClick={() => handlePickExprOption(idx)}
                      className={`rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${style}`}
                    >
                      <span>{opt.meaning}</span>
                      {answered && idx === activeExprQuiz.answerIndex && (
                        <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                      )}
                      {answered && idx === exprPicked && idx !== activeExprQuiz.answerIndex && (
                        <XCircle className="w-4 h-4 text-err shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {exprPicked !== null && (
                <div className="rounded-xl border border-rule bg-paper p-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display italic text-sm text-ink-2">
                    “{activeExprQuiz.target.example}”
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        speakText(`${activeExprQuiz.target.term}. ${activeExprQuiz.target.example}`, {
                          accent,
                          rate: 0.92,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-accent" />
                      <span>Hear</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextExprQuiz}
                      className="btn-meadow rounded-xl px-4 py-1.5 text-xs font-bold min-h-[36px]"
                    >
                      Next Idiom
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {saveToast && (
            <p className="text-xs font-semibold text-accent-soft-ink bg-accent-soft rounded-lg px-3.5 py-2">
              {saveToast}
            </p>
          )}

          <div className="border-t border-ink divide-y divide-rule">
            {filteredIdioms.map((item) => {
              const saved = savedWordSet.has(item.expression.toLowerCase());
              return (
                <article
                  key={item.expression}
                  className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start hover:bg-paper-2/50 px-2 rounded-lg transition-colors"
                >
                  <div className="md:col-span-4">
                    <h3 className="font-display text-lg font-semibold text-ink">{item.expression}</h3>
                    <p className="text-xs text-muted capitalize mt-0.5">
                      {item.level} · {item.register}
                    </p>
                  </div>
                  <div className="md:col-span-6 space-y-1">
                    <p className="text-sm text-ink">{item.meaning}</p>
                    <p className="font-display text-sm text-muted italic">“{item.example}”</p>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end gap-1.5">
                    <button
                      type="button"
                      disabled={saved}
                      onClick={() =>
                        handleSaveReferenceExpression(
                          item.expression,
                          item.meaning,
                          item.example,
                          item.level,
                          'Idioms & Collocations'
                        )
                      }
                      aria-label={saved ? 'Saved in deck' : `Save ${item.expression} to personal deck`}
                      className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold min-h-[36px] transition-colors ${
                        saved
                          ? 'border-accent/35 bg-accent-soft text-accent-soft-ink'
                          : 'border-rule bg-paper-2 text-ink hover:border-ink/40'
                      }`}
                    >
                      {saved ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5 text-accent" />}
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(`${item.expression}. ${item.example}`, { accent, rate: 0.92 })}
                      aria-label={`Pronounce ${item.expression}`}
                      className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border border-rule bg-paper-2 text-muted hover:text-accent hover:border-ink/40 transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: WORD FAMILIES & MORPHOLOGY */}
      {tab === 'families' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setLevelFilter(lvl);
                    setWfSeed(0);
                    setWfChoice(null);
                    setWfTyped('');
                    setWfChecked(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border capitalize transition-colors whitespace-nowrap min-h-[34px] ${
                    levelFilter === lvl
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                  }`}
                >
                  {lvl === 'all' ? t('common.allLevels') : levelLabel(lvl)}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setWfQuizOpen((v) => !v);
                setWfChoice(null);
                setWfTyped('');
                setWfChecked(false);
              }}
              className="rounded-xl border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 transition-opacity min-h-[38px]"
            >
              {wfQuizOpen ? t('ref.hideDrill') : t('ref.wordFormationQuiz')}
            </button>
          </div>

          {wfQuizOpen && (
            <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-muted">
                    Word Formation ({activeWordFamilyQuiz.entry.cefr}) · Root:{' '}
                    <span className="text-ink font-semibold">{activeWordFamilyQuiz.entry.root}</span> · Target:{' '}
                    <span className="text-accent font-semibold">{activeWordFamilyQuiz.entry.targetPos}</span>
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink mt-1 leading-snug">
                    {activeWordFamilyQuiz.entry.quizSentence}
                  </h3>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="inline-flex items-center p-1 rounded-lg border border-rule bg-paper">
                    {(
                      [
                        { id: 'choice', label: 'Choose' },
                        { id: 'type', label: 'Type' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setWfMode(m.id);
                          setWfChoice(null);
                          setWfTyped('');
                          setWfChecked(false);
                        }}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                          wfMode === m.id ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono text-xs text-accent font-medium tabular-nums">
                    Streak: {wfStreak}
                  </span>
                </div>
              </div>

              {wfMode === 'choice' ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {activeWordFamilyQuiz.options.map((opt) => {
                    const isAnswer =
                      opt.toLowerCase() === activeWordFamilyQuiz.entry.answer.toLowerCase();
                    let style = 'border-rule bg-paper hover:border-ink/50 text-ink';
                    if (wfChecked) {
                      if (isAnswer) {
                        style = 'border-ok bg-ok-soft text-ok-ink font-semibold';
                      } else if (opt === wfChoice) {
                        style = 'border-err bg-err-soft text-err-ink';
                      } else {
                        style = 'border-rule bg-paper opacity-55 text-muted';
                      }
                    }
                    return (
                      <button
                        key={`wf-opt-${opt}`}
                        type="button"
                        disabled={wfChecked}
                        onClick={() => handlePickWfOption(opt)}
                        className={`rounded-xl border px-3.5 py-3 text-left text-sm transition-colors flex items-center justify-between gap-2 min-h-[44px] ${style}`}
                      >
                        <span>{opt}</span>
                        {wfChecked && isAnswer && <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />}
                        {wfChecked && opt === wfChoice && !isAnswer && (
                          <XCircle className="w-4 h-4 text-err shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <form onSubmit={handleCheckWfTyped} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    disabled={wfChecked}
                    value={wfTyped}
                    onChange={(e) => setWfTyped(e.target.value)}
                    placeholder={`Type the ${activeWordFamilyQuiz.entry.targetPos.toLowerCase()} form of "${activeWordFamilyQuiz.entry.root}"...`}
                    className="flex-1 rounded-xl border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted min-h-[44px]"
                  />
                  {!wfChecked && (
                    <button
                      type="submit"
                      className="rounded-xl border border-ink bg-ink px-5 py-2.5 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 min-h-[44px] whitespace-nowrap"
                    >
                      Check Answer
                    </button>
                  )}
                </form>
              )}

              {wfChecked && (
                <div className="rounded-xl border border-rule bg-paper p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className={`text-xs font-semibold ${wfIsCorrect ? 'text-ok' : 'text-err'}`}>
                      {wfIsCorrect
                        ? `Correct (+8 XP) — “${activeWordFamilyQuiz.entry.answer}”`
                        : `Expected form: “${activeWordFamilyQuiz.entry.answer}” (${activeWordFamilyQuiz.entry.targetPos})`}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          speakText(
                            activeWordFamilyQuiz.entry.quizSentence.replace(
                              '___',
                              activeWordFamilyQuiz.entry.answer
                            ),
                            { accent, rate: 0.92 }
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-accent" />
                        <span>Hear Sentence</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextWfQuiz}
                        className="btn-meadow rounded-xl px-4 py-1.5 text-xs font-bold min-h-[36px]"
                      >
                        Next Family
                      </button>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                    {activeWordFamilyQuiz.entry.explanation}
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="overflow-x-auto border-t border-ink">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-rule text-xs font-semibold text-muted">
                  <th className="py-3 pr-4">Root · CEFR</th>
                  <th className="py-3 pr-4">Noun</th>
                  <th className="py-3 pr-4">Verb</th>
                  <th className="py-3 pr-4">Adjective</th>
                  <th className="py-3 pr-4">Adverb</th>
                  <th className="py-3 pr-4 hidden lg:table-cell">Natural Usage</th>
                  <th className="py-3 text-right">Voice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-sm">
                {filteredFamilies.map((wf) => (
                  <tr key={wf.id} className="hover:bg-paper-2/60 transition-colors">
                    <td className="py-3.5 pr-4 whitespace-nowrap">
                      <span className="font-display text-base font-semibold text-ink">{wf.root}</span>
                      <span className="font-mono text-[11px] text-muted ml-2">{wf.cefr}</span>
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-ink whitespace-nowrap">{wf.noun}</td>
                    <td className="py-3.5 pr-4 font-mono text-xs sm:text-sm text-accent whitespace-nowrap">
                      {wf.verb}
                    </td>
                    <td className="py-3.5 pr-4 text-ink-2 whitespace-nowrap">{wf.adjective}</td>
                    <td className="py-3.5 pr-4 text-ink-2 whitespace-nowrap">{wf.adverb}</td>
                    <td className="py-3.5 pr-4 hidden lg:table-cell">
                      <p className="font-display italic text-xs sm:text-sm text-muted">“{wf.example}”</p>
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          const spokenForms = [wf.noun, wf.verb, wf.adjective, wf.adverb]
                            .filter((f) => f && f !== '—')
                            .join(', ');
                          speakText(`${spokenForms}. ${wf.example}`, { accent, rate: 0.9 });
                        }}
                        aria-label={`Pronounce ${wf.root} word family`}
                        className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-xl border border-rule bg-paper-2 text-muted hover:text-accent hover:border-ink/40 transition-colors"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: CONFUSABLE WORDS & COMMON TRAPS */}
      {tab === 'confusables' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setLevelFilter(lvl);
                    setConfSeed(0);
                    setConfPicked(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border capitalize transition-colors whitespace-nowrap min-h-[34px] ${
                    levelFilter === lvl
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                  }`}
                >
                  {lvl === 'all' ? t('common.allLevels') : levelLabel(lvl)}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setConfQuizOpen((v) => !v);
                setConfPicked(null);
              }}
              className="rounded-xl border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 transition-opacity min-h-[38px]"
            >
              {confQuizOpen ? t('ref.hideDrill') : t('ref.confusableQuiz')}
            </button>
          </div>

          <CollapsePanel open={confQuizOpen}>
            {activeConfusableQuiz && (
              <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs text-muted">
                      {t('ref.confusableQuiz')} · {activeConfusableQuiz.cefr} ·{' '}
                      <span className="text-ink font-semibold">
                        {activeConfusableQuiz.wordA} vs. {activeConfusableQuiz.wordB}
                      </span>
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink mt-1 leading-snug">
                      {activeConfusableQuiz.quizSentence}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-accent font-semibold tabular-nums">
                    Streak: {confStreak}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    [
                      { side: 'A' as const, word: activeConfusableQuiz.wordA },
                      { side: 'B' as const, word: activeConfusableQuiz.wordB },
                    ]
                  ).map((choice) => {
                    const answered = confPicked !== null;
                    const isCorrect = choice.side === activeConfusableQuiz.answer;
                    let style = 'border-rule bg-paper hover:border-accent/60 text-ink';
                    if (answered) {
                      if (isCorrect) {
                        style = 'border-ok bg-ok-soft text-ok-ink font-semibold animate-pop-success';
                      } else if (choice.side === confPicked) {
                        style = 'border-err bg-err-soft text-err-ink animate-shake-gentle';
                      } else {
                        style = 'border-rule bg-paper opacity-55 text-muted';
                      }
                    }
                    return (
                      <button
                        key={choice.side}
                        type="button"
                        disabled={answered}
                        onClick={() => handlePickConfusable(choice.side)}
                        className={`rounded-2xl border px-4 py-3.5 text-left text-base font-bold transition-colors min-h-[52px] flex items-center justify-between gap-3 ${style}`}
                      >
                        <span>{choice.word}</span>
                        {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />}
                        {answered && choice.side === confPicked && !isCorrect && (
                          <XCircle className="w-4 h-4 text-err shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {confPicked !== null && (
                  <div className="rounded-2xl border border-rule bg-paper p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold ${
                          confPicked === activeConfusableQuiz.answer ? 'text-ok' : 'text-err'
                        }`}
                      >
                        {confPicked === activeConfusableQuiz.answer
                          ? `${t('common.correct')} (+6 XP)`
                          : `${t('common.answer')}: “${
                              activeConfusableQuiz.answer === 'A'
                                ? activeConfusableQuiz.wordA
                                : activeConfusableQuiz.wordB
                            }”`}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            playAudio(
                              `conf-q-${activeConfusableQuiz.id}`,
                              activeConfusableQuiz.quizSentence.replace(
                                '___',
                                activeConfusableQuiz.answer === 'A'
                                  ? activeConfusableQuiz.wordA
                                  : activeConfusableQuiz.wordB
                              ),
                              0.92
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink min-h-[36px]"
                        >
                          {speakingKey === `conf-q-${activeConfusableQuiz.id}` ? (
                            <AudioWaveBars active className="text-accent" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5 text-accent" />
                          )}
                          <span>{t('common.hear')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleNextConfusable}
                          className="btn-meadow rounded-full px-4 py-1.5 text-xs font-bold min-h-[36px]"
                        >
                          {t('common.next')}
                        </button>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                      {activeConfusableQuiz.explanation}
                    </p>
                  </div>
                )}
              </div>
            )}
          </CollapsePanel>

          {filteredConfusables.length === 0 ? (
            <div className="rounded-2xl border border-rule bg-paper-2 p-6 text-center space-y-2">
              <p className="text-xs font-semibold text-ink">{t('ref.noMatches')}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setLevelFilter('all');
                }}
                className="text-xs font-bold text-accent hover:underline"
              >
                {t('ref.resetFilters')}
              </button>
            </div>
          ) : (
            <div className="border-t border-ink divide-y divide-rule">
              {filteredConfusables.map((pair) => (
                <article
                  key={pair.id}
                  className="py-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-start hover:bg-paper-2/50 px-2 rounded-lg transition-colors"
                >
                  <div className="lg:col-span-3 space-y-0.5">
                    <h3 className="font-display text-lg font-bold text-ink">
                      {pair.wordA}{' '}
                      <span className="text-xs font-mono font-normal text-muted mx-0.5">vs.</span>{' '}
                      {pair.wordB}
                    </h3>
                    <p className="text-xs text-muted capitalize">
                      {levelLabel(pair.level)} · {pair.cefr}
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-2">
                    <p className="text-sm font-medium text-ink leading-relaxed">{pair.diffSummary}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <p className="text-ink-2 italic">
                        <strong className="not-italic font-semibold text-accent">{pair.wordA}:</strong> “{pair.exampleA}”
                      </p>
                      <p className="text-ink-2 italic">
                        <strong className="not-italic font-semibold text-accent">{pair.wordB}:</strong> “{pair.exampleB}”
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-1 flex lg:justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        playAudio(
                          `conf-${pair.id}`,
                          `${pair.wordA}. ${pair.exampleA} ${pair.wordB}. ${pair.exampleB}`,
                          0.92
                        )
                      }
                      aria-label={`Pronounce ${pair.wordA} versus ${pair.wordB}`}
                      className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border border-rule bg-paper-2 text-muted hover:text-accent hover:border-accent/50 transition-colors"
                    >
                      {speakingKey === `conf-${pair.id}` ? (
                        <AudioWaveBars active className="text-accent" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: PRONUNCIATION, MINIMAL PAIRS & EAR-TRAINING LAB */}
      {tab === 'pronunciation' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Sounds' },
                  { id: 'Vowels', label: 'Vowel Pairs' },
                  { id: 'Consonants', label: 'Consonant Pairs' },
                  { id: 'Word Stress', label: 'Word Stress Shifts' },
                  { id: 'Traps', label: 'Silent Letters & Traps' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setPronFilter(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors min-h-[34px] ${
                    pronFilter === cat.id
                      ? 'border-accent bg-accent-soft text-accent-soft-ink font-semibold'
                      : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                const opening = !earOpen;
                setEarOpen(opening);
                if (opening) {
                  setEarPicked(null);
                  handlePlayEarTarget(0.88);
                }
              }}
              className="rounded-xl border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 transition-opacity min-h-[38px]"
            >
              {earOpen ? 'Hide Ear Trainer' : 'Minimal-Pair Ear Trainer'}
            </button>
          </div>

          {/* Interactive Offline Minimal-Pair Ear-Training Quiz */}
          {earOpen && activeEarPair && (
            <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs text-muted">
                    Ear-Training Quiz · {activeEarPair.category} · Contrast {activeEarPair.contrast}
                  </p>
                  <h3 className="text-lg font-bold text-ink mt-0.5">
                    Which word did you hear?
                  </h3>
                </div>
                <span className="font-mono text-xs text-accent font-medium tabular-nums">
                  Listening streak: {earStreak}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePlayEarTarget(0.88)}
                  className="inline-flex items-center gap-2 rounded-xl border border-ink bg-ink px-4 py-2.5 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 min-h-[42px]"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Play Word</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePlayEarTarget(0.65)}
                  className="rounded-xl border border-rule bg-paper px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[42px]"
                >
                  Play Slowly (0.65x)
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    { side: 'A' as const, word: activeEarPair.wordA, ipa: activeEarPair.ipaA },
                    { side: 'B' as const, word: activeEarPair.wordB, ipa: activeEarPair.ipaB },
                  ]
                ).map((choice) => {
                  const answered = earPicked !== null;
                  let style = 'border-rule bg-paper hover:border-ink/50 text-ink';
                  if (answered) {
                    if (choice.side === earTargetSide) {
                      style = 'border-ok bg-ok-soft text-ok-ink font-semibold';
                    } else if (choice.side === earPicked) {
                      style = 'border-err bg-err-soft text-err-ink';
                    } else {
                      style = 'border-rule bg-paper opacity-55 text-muted';
                    }
                  }
                  return (
                    <button
                      key={choice.side}
                      type="button"
                      disabled={answered}
                      onClick={() => handlePickEarSide(choice.side)}
                      className={`rounded-xl border px-4 py-4 text-left transition-colors min-h-[56px] flex items-center justify-between gap-3 ${style}`}
                    >
                      <div>
                        <p className="text-base font-bold">{choice.word}</p>
                        {answered && (
                          <p className="font-mono text-xs text-muted mt-0.5">{choice.ipa}</p>
                        )}
                      </div>
                      {answered && choice.side === earTargetSide && (
                        <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                      )}
                      {answered && choice.side === earPicked && choice.side !== earTargetSide && (
                        <XCircle className="w-4 h-4 text-err shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {earPicked !== null && (
                <div className="rounded-xl border border-rule bg-paper p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold ${
                        earPicked === earTargetSide ? 'text-ok' : 'text-err'
                      }`}
                    >
                      {earPicked === earTargetSide
                        ? `Sharp ear! (+6 XP) — Spoken word: “${activeEarWord}”`
                        : `Spoken word was “${activeEarWord}”`}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          `${stripParens(activeEarPair.wordA)}, versus ${stripParens(activeEarPair.wordB)}. ${activeEarPair.sentence}`,
                          { accent, rate: 0.88 }
                        )
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-accent" />
                      <span>Compare Both</span>
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                    {activeEarPair.tip}
                  </p>
                  <p className="text-xs text-muted italic">“{activeEarPair.sentence}”</p>
                  <button
                    type="button"
                    onClick={handleNextEarPair}
                    className="btn-meadow rounded-full px-5 py-2 text-xs sm:text-sm font-bold min-h-[40px]"
                  >
                    Next Minimal Pair
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Minimal Pairs List */}
          {filteredMinimalPairs.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-ink">
                  Minimal Pairs & Stress Contrasts ({filteredMinimalPairs.length})
                </h3>
                <span className="text-xs text-muted">Tap either word or full sentence to listen</span>
              </div>
              <div className="border-t border-ink divide-y divide-rule">
                {filteredMinimalPairs.map((pair) => (
                  <article
                    key={pair.id}
                    className="py-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-start hover:bg-paper-2/50 px-2 rounded-lg transition-colors"
                  >
                    <div className="lg:col-span-2">
                      <p className="font-mono text-xs font-semibold text-accent">{pair.contrast}</p>
                      <p className="text-[11px] text-muted mt-0.5">{pair.category}</p>
                    </div>

                    <div className="lg:col-span-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speakText(stripParens(pair.wordA), { accent, rate: 0.88 })}
                        className="inline-flex items-center gap-2 rounded-lg border border-rule bg-paper-2 px-3 py-1.5 text-left hover:border-ink/40 transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span>
                          <span className="text-sm font-bold text-ink">{pair.wordA}</span>{' '}
                          <span className="font-mono text-[11px] text-muted">{pair.ipaA}</span>
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speakText(stripParens(pair.wordB), { accent, rate: 0.88 })}
                        className="inline-flex items-center gap-2 rounded-lg border border-rule bg-paper-2 px-3 py-1.5 text-left hover:border-ink/40 transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span>
                          <span className="text-sm font-bold text-ink">{pair.wordB}</span>{' '}
                          <span className="font-mono text-[11px] text-muted">{pair.ipaB}</span>
                        </span>
                      </button>
                    </div>

                    <div className="lg:col-span-5 space-y-1">
                      <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">{pair.tip}</p>
                      <p className="text-xs text-muted italic">“{pair.sentence}”</p>
                    </div>

                    <div className="lg:col-span-1 flex lg:justify-end">
                      <button
                        type="button"
                        onClick={() => speakText(pair.sentence, { accent, rate: 0.9 })}
                        aria-label={`Hear contrast sentence for ${pair.wordA} and ${pair.wordB}`}
                        className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border border-rule bg-paper-2 text-muted hover:text-accent hover:border-ink/40 transition-colors"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Silent Letters & Tricky Pronunciation Traps */}
          {filteredTraps.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-ink">
                  Silent Letters & Tricky Pronunciation Traps ({filteredTraps.length})
                </h3>
                <span className="text-xs text-muted">High-frequency words often mispronounced</span>
              </div>
              <div className="border-t border-ink divide-y divide-rule">
                {filteredTraps.map((item) => (
                  <article
                    key={item.word}
                    className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start hover:bg-paper-2/50 px-2 rounded-lg transition-colors"
                  >
                    <div className="md:col-span-3">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <h4 className="text-base font-bold text-ink">{item.word}</h4>
                        <span className="font-mono text-xs text-accent">{item.ipa}</span>
                      </div>
                      <p className="text-xs text-muted mt-0.5">{item.trap}</p>
                    </div>
                    <div className="md:col-span-8 space-y-1">
                      <p className="text-sm text-ink-2 leading-relaxed">{item.tip}</p>
                      <p className="text-xs text-muted italic">“{item.example}”</p>
                    </div>
                    <div className="md:col-span-1 flex md:justify-end">
                      <button
                        type="button"
                        onClick={() => speakText(`${item.word}. ${item.example}`, { accent, rate: 0.9 })}
                        aria-label={`Pronounce ${item.word}`}
                        className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border border-rule bg-paper-2 text-muted hover:text-accent hover:border-ink/40 transition-colors"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 7: 44-SOUND IPA PHONETICS, CONNECTED SPEECH & TONGUE TWISTERS LAB */}
      {tab === 'phonetics' && <PhoneticsLabPanel store={store} accent={accent} />}
      </motion.div>
    </div>
  );
};
