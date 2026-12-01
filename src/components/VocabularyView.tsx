import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import { getTodayKey } from '../hooks/useAppStore';
import type { Level, VocabItem, VocabStatus } from '../types';
import {
  ALL_VOCABULARY,
  VOCAB_CATEGORIES,
  generateVocabQuiz,
  type GeneratedVocabQuestion,
  type VocabQuizMode,
} from '../data/vocabulary';
import { speakText } from '../utils/speech';

interface VocabularyViewProps {
  store: AppStore;
  initialLevel?: Level | 'all';
}

type VocabSubView = 'bank' | 'flashcards' | 'quiz' | 'match';
type StatusFilter = 'all' | 'due' | 'new' | 'learning' | 'mastered' | 'bookmarked';

const PAGE_SIZE = 24;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const VocabularyView: React.FC<VocabularyViewProps> = ({ store, initialLevel = 'all' }) => {
  const { data, stats, updateVocabProgress, addCustomVocab, removeCustomVocab } = store;
  const today = getTodayKey();

  const [subView, setSubView] = useState<VocabSubView>('bank');
  const [levelFilter, setLevelFilter] = useState<Level | 'all'>(initialLevel);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [accent, setAccent] = useState<'en-US' | 'en-GB'>(() => data.audioPrefs.accent || 'en-US');
  const [page, setPage] = useState<number>(1);

  // Add custom word form
  const [showAddWord, setShowAddWord] = useState<boolean>(false);
  const [newWord, setNewWord] = useState<string>('');
  const [newPos, setNewPos] = useState<VocabItem['pos']>('noun');
  const [newLevel, setNewLevel] = useState<Level>('intermediate');
  const [newIpa, setNewIpa] = useState<string>('');
  const [newDef, setNewDef] = useState<string>('');
  const [newExample, setNewExample] = useState<string>('');
  const [addError, setAddError] = useState<string | null>(null);

  // Flashcard state
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [cardFlipped, setCardFlipped] = useState<boolean>(false);

  // Quiz state
  const [quizMode, setQuizMode] = useState<VocabQuizMode | 'mixed' | 'typing'>('mixed');
  const [quizCount, setQuizCount] = useState<number>(10);
  const [focusUnmastered, setFocusUnmastered] = useState<boolean>(true);
  const [quizQuestions, setQuizQuestions] = useState<GeneratedVocabQuestion[] | null>(null);
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [typedAnswer, setTypedAnswer] = useState<string>('');
  const [typedChecked, setTypedChecked] = useState<boolean>(false);
  const [typedCorrect, setTypedCorrect] = useState<boolean>(false);
  const [showTypingHint, setShowTypingHint] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const typingInputRef = useRef<HTMLInputElement | null>(null);

  // Match Sprint state (6-pair fast active recall)
  const [matchPairs, setMatchPairs] = useState<VocabItem[]>([]);
  const [matchDefOrder, setMatchDefOrder] = useState<VocabItem[]>([]);
  const [matchSelectedWordId, setMatchSelectedWordId] = useState<string | null>(null);
  const [matchMatchedIds, setMatchMatchedIds] = useState<string[]>([]);
  const [matchWrongPair, setMatchWrongPair] = useState<{ wordId: string; defId: string } | null>(null);
  const [matchMistakes, setMatchMistakes] = useState<number>(0);
  const [matchSeconds, setMatchSeconds] = useState<number>(0);
  const [matchBestSec, setMatchBestSec] = useState<number | null>(null);

  const combinedVocab = useMemo(
    () => [...data.customVocab, ...ALL_VOCABULARY],
    [data.customVocab]
  );

  const dynamicCounts = useMemo(
    () => ({
      all: combinedVocab.length,
      beginner: combinedVocab.filter((v) => v.level === 'beginner').length,
      intermediate: combinedVocab.filter((v) => v.level === 'intermediate').length,
      advanced: combinedVocab.filter((v) => v.level === 'advanced').length,
    }),
    [combinedVocab]
  );

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return combinedVocab.filter((item) => {
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;

      const prog = data.vocabProgress[item.id];
      const status: VocabStatus = prog?.status ?? 'new';
      if (statusFilter === 'bookmarked' && !prog?.bookmarked) return false;
      if (statusFilter === 'due' && !(prog?.nextReviewDate && prog.nextReviewDate <= today)) {
        return false;
      }
      if (
        statusFilter !== 'all' &&
        statusFilter !== 'bookmarked' &&
        statusFilter !== 'due' &&
        status !== statusFilter
      ) {
        return false;
      }

      if (q) {
        return (
          item.word.toLowerCase().includes(q) ||
          item.definition.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [combinedVocab, levelFilter, categoryFilter, statusFilter, searchQuery, data.vocabProgress, today]);

  const totalPages = Math.max(1, Math.ceil(filteredWords.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedWords = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredWords.slice(start, start + PAGE_SIZE);
  }, [filteredWords, safePage]);

  const flashcardDeck = useMemo(() => {
    const source = filteredWords.length > 0 ? filteredWords : combinedVocab;
    return [...source].sort((a, b) => {
      const rank = (id: string) => {
        const p = data.vocabProgress[id];
        if (p?.nextReviewDate && p.nextReviewDate <= today) return 0; // Due SRS first
        const s = p?.status ?? 'new';
        return s === 'learning' ? 1 : s === 'new' ? 2 : 3;
      };
      return rank(a.id) - rank(b.id);
    });
  }, [filteredWords, combinedVocab, data.vocabProgress, today]);

  const activeCard: VocabItem | undefined = flashcardDeck[cardIndex % Math.max(1, flashcardDeck.length)];

  const handleCycleStatus = (wordId: string) => {
    const current = data.vocabProgress[wordId]?.status ?? 'new';
    const next: VocabStatus =
      current === 'new' ? 'learning' : current === 'learning' ? 'mastered' : 'new';
    updateVocabProgress(wordId, { status: next });
  };

  const handleToggleBookmark = (wordId: string) => {
    const current = Boolean(data.vocabProgress[wordId]?.bookmarked);
    updateVocabProgress(wordId, { bookmarked: !current });
  };

  const handleRateCard = (status: VocabStatus, isCorrect?: boolean) => {
    if (!activeCard) return;
    updateVocabProgress(activeCard.id, { status, isCorrect });
    setCardFlipped(false);
    setCardIndex((prev) => (prev + 1) % Math.max(1, flashcardDeck.length));
  };

  const handleAddCustomWord = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError(null);
    if (!newWord.trim() || !newDef.trim()) {
      setAddError('Enter both a word/phrase and a clear definition.');
      return;
    }
    const item: VocabItem = {
      id: `custom-v-${Date.now()}`,
      word: newWord.trim(),
      pos: newPos,
      ipa: newIpa.trim() || `/${newWord.trim().toLowerCase()}/`,
      definition: newDef.trim(),
      example: newExample.trim() || `I practiced using "${newWord.trim()}" in a sentence today.`,
      level: newLevel,
      category: 'Personal Deck',
    };
    addCustomVocab(item);
    setNewWord('');
    setNewIpa('');
    setNewDef('');
    setNewExample('');
    setShowAddWord(false);
    setPage(1);
  };

  const handleStartQuiz = (onlyDue = false) => {
    const priorityIds = onlyDue
      ? stats.dueVocabIds
      : focusUnmastered
        ? [
            ...stats.dueVocabIds,
            ...combinedVocab
              .filter((w) => data.vocabProgress[w.id]?.status !== 'mastered')
              .map((w) => w.id),
          ]
        : undefined;

    const generated = generateVocabQuiz({
      level: onlyDue ? 'all' : levelFilter,
      mode: quizMode === 'typing' ? 'definition' : quizMode,
      count: onlyDue ? Math.min(20, Math.max(5, stats.dueVocabCount)) : quizCount,
      category: onlyDue ? 'All' : categoryFilter,
      prioritizeIds: priorityIds,
      extraItems: data.customVocab,
    });
    setQuizQuestions(generated);
    setQuizIdx(0);
    setSelectedOption(null);
    setTypedAnswer('');
    setTypedChecked(false);
    setTypedCorrect(false);
    setShowTypingHint(false);
    setQuizScore(0);
    setQuizFinished(false);

    if (quizMode !== 'typing' && generated[0]?.mode === 'listening') {
      speakText(generated[0].wordItem.word, { accent, rate: 0.9 });
    }
    if (quizMode === 'typing') {
      requestAnimationFrame(() => typingInputRef.current?.focus());
    }
  };

  const handleAnswerQuiz = (optionIdx: number) => {
    if (!quizQuestions || selectedOption !== null) return;
    const current = quizQuestions[quizIdx];
    const isCorrect = optionIdx === current.correctIndex;
    setSelectedOption(optionIdx);
    if (isCorrect) setQuizScore((s) => s + 1);
    updateVocabProgress(current.wordItem.id, { isCorrect });
  };

  const handleCheckTypingAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizQuestions) return;
    if (typedChecked) {
      handleNextQuizQuestion();
      return;
    }
    const current = quizQuestions[quizIdx];
    const expected = current.wordItem.word.trim().toLowerCase();
    const actual = typedAnswer.trim().toLowerCase();
    const isCorrect = actual === expected;
    setTypedChecked(true);
    setTypedCorrect(isCorrect);
    if (isCorrect) setQuizScore((s) => s + 1);
    updateVocabProgress(current.wordItem.id, { isCorrect });
  };

  const handleNextQuizQuestion = () => {
    if (!quizQuestions) return;
    if (quizIdx + 1 >= quizQuestions.length) {
      setQuizFinished(true);
      return;
    }
    const nextIndex = quizIdx + 1;
    setQuizIdx(nextIndex);
    setSelectedOption(null);
    setTypedAnswer('');
    setTypedChecked(false);
    setTypedCorrect(false);
    setShowTypingHint(false);
    if (quizMode !== 'typing' && quizQuestions[nextIndex]?.mode === 'listening') {
      speakText(quizQuestions[nextIndex].wordItem.word, { accent, rate: 0.9 });
    }
    if (quizMode === 'typing') {
      requestAnimationFrame(() => typingInputRef.current?.focus());
    }
  };

  const startMatchRound = () => {
    const pool = filteredWords.length >= 6 ? filteredWords : combinedVocab;
    const unmastered = pool.filter((w) => data.vocabProgress[w.id]?.status !== 'mastered');
    const source = unmastered.length >= 6 ? unmastered : pool;
    const picked = shuffleArray(source).slice(0, Math.min(6, source.length));
    setMatchPairs(picked);
    setMatchDefOrder(shuffleArray(picked));
    setMatchSelectedWordId(null);
    setMatchMatchedIds([]);
    setMatchWrongPair(null);
    setMatchMistakes(0);
    setMatchSeconds(0);
  };

  const matchCompleted = matchPairs.length > 0 && matchMatchedIds.length === matchPairs.length;

  useEffect(() => {
    if (subView === 'match' && matchPairs.length === 0) {
      startMatchRound();
    }
  }, [subView, matchPairs.length]);

  useEffect(() => {
    if (subView !== 'match' || matchPairs.length === 0 || matchCompleted) return;
    const id = window.setInterval(() => {
      setMatchSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [subView, matchPairs.length, matchCompleted]);

  const handleSelectMatchDef = (defItem: VocabItem) => {
    if (!matchSelectedWordId || matchMatchedIds.includes(defItem.id)) return;
    if (matchSelectedWordId === defItem.id) {
      const nextMatched = [...matchMatchedIds, defItem.id];
      setMatchMatchedIds(nextMatched);
      setMatchSelectedWordId(null);
      setMatchWrongPair(null);
      updateVocabProgress(defItem.id, { isCorrect: true });
      if (nextMatched.length === matchPairs.length) {
        setMatchBestSec((prev) => (prev === null ? matchSeconds : Math.min(prev, matchSeconds)));
      }
    } else {
      setMatchMistakes((m) => m + 1);
      setMatchWrongPair({ wordId: matchSelectedWordId, defId: defItem.id });
      updateVocabProgress(matchSelectedWordId, { isCorrect: false });
      window.setTimeout(() => {
        setMatchWrongPair(null);
        setMatchSelectedWordId(null);
      }, 480);
    }
  };

  // Keyboard shortcuts in Flashcards (Space, 1/2/3, A) and Vocab Quiz (1-4, Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (subView === 'flashcards' && activeCard) {
        if (e.key === ' ') {
          e.preventDefault();
          setCardFlipped((f) => !f);
        } else if (e.key.toLowerCase() === 'a') {
          e.preventDefault();
          speakText(cardFlipped ? `${activeCard.word}. ${activeCard.example}` : activeCard.word, {
            accent,
            rate: 0.9,
          });
        } else if (e.key === '1') {
          e.preventDefault();
          handleRateCard('learning', false);
        } else if (e.key === '2') {
          e.preventDefault();
          handleRateCard('learning', true);
        } else if (e.key === '3') {
          e.preventDefault();
          handleRateCard('mastered', true);
        }
        return;
      }

      if (subView === 'quiz' && quizQuestions && !quizFinished) {
        const q = quizQuestions[quizIdx];
        if (!q) return;
        if (quizMode === 'typing') {
          if (typedChecked && e.key === 'Enter') {
            e.preventDefault();
            handleNextQuizQuestion();
          }
          return;
        }
        if (selectedOption === null && ['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < q.options.length) {
            e.preventDefault();
            handleAnswerQuiz(idx);
          }
        } else if (selectedOption !== null && e.key === 'Enter') {
          e.preventDefault();
          handleNextQuizQuestion();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const levelCountsLabel = (lvl: Level | 'all') => {
    if (lvl === 'all') return `All (${dynamicCounts.all})`;
    if (lvl === 'beginner') return `Beginner (${dynamicCounts.beginner})`;
    if (lvl === 'intermediate') return `Intermediate (${dynamicCounts.intermediate})`;
    return `Advanced (${dynamicCounts.advanced})`;
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-rule">
        <div className="space-y-1">
          <p className="font-mono text-[11px] sm:text-xs text-muted tabular-nums">
            {dynamicCounts.all.toLocaleString()} offline entries · Spaced-repetition · US & UK Speech
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight">
            Vocabulary Studio
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddWord((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper-2 px-3.5 py-2 text-xs font-semibold text-ink hover:border-accent/60 transition-colors whitespace-nowrap min-h-[40px] surface-card"
          >
            <Plus className="w-3.5 h-3.5 text-accent" />
            <span>Add Word</span>
          </button>

          {/* Accent Switch */}
          <div className="inline-flex items-center p-1 rounded-full border border-rule bg-paper-2 surface-card">
            {(['en-US', 'en-GB'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setAccent(code)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap min-h-[34px] ${
                  accent === code
                    ? 'bg-ink text-paper'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {code === 'en-US' ? 'US' : 'UK'}
              </button>
            ))}
          </div>

          {/* Sub-view Switcher */}
          <div className="inline-flex items-center p-1 rounded-2xl border border-rule bg-paper-2 overflow-x-auto no-scrollbar max-w-full surface-card">
            {(
              [
                { id: 'bank', label: 'Word Bank' },
                { id: 'flashcards', label: 'Flashcards' },
                { id: 'quiz', label: 'Vocab Quiz' },
                { id: 'match', label: 'Match Sprint' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSubView(tab.id);
                  setCardFlipped(false);
                  if (tab.id === 'match') {
                    startMatchRound();
                  }
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap min-h-[36px] ${
                  subView === tab.id
                    ? 'bg-accent text-accent-ink shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Add Custom Word Local Form */}
      {showAddWord && (
        <form
          onSubmit={handleAddCustomWord}
          className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-bold text-ink">Add a Personal Word to Your Local Deck</h2>
            <button
              type="button"
              onClick={() => setShowAddWord(false)}
              aria-label="Close form"
              className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-muted hover:text-ink hover:bg-paper"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              value={newWord}
              onChange={(e) => setNewWord(e.target.value)}
              placeholder="Word or phrase *"
              className="sm:col-span-2 rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted min-h-[42px]"
            />
            <select
              aria-label="Part of speech"
              value={newPos}
              onChange={(e) => setNewPos(e.target.value as VocabItem['pos'])}
              className="rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm text-ink min-h-[42px]"
            >
              <option value="noun">Noun</option>
              <option value="verb">Verb</option>
              <option value="adj">Adjective</option>
              <option value="adv">Adverb</option>
              <option value="phrase">Phrase / Idiom</option>
            </select>
            <select
              aria-label="Level"
              value={newLevel}
              onChange={(e) => setNewLevel(e.target.value as Level)}
              className="rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm text-ink min-h-[42px]"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={newDef}
              onChange={(e) => setNewDef(e.target.value)}
              placeholder="Clear English definition *"
              className="sm:col-span-2 rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted min-h-[42px]"
            />
            <input
              type="text"
              value={newIpa}
              onChange={(e) => setNewIpa(e.target.value)}
              placeholder="IPA (optional, e.g. /ˈluːsɪd/)"
              className="rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm font-mono text-ink placeholder:text-muted min-h-[42px]"
            />
          </div>
          <input
            type="text"
            value={newExample}
            onChange={(e) => setNewExample(e.target.value)}
            placeholder="Natural example sentence (optional)"
            className="w-full rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted min-h-[42px]"
          />
          {addError && <p className="text-xs font-semibold text-err">{addError}</p>}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddWord(false)}
              className="rounded-[10px] border border-rule bg-paper px-4 py-2 text-xs font-semibold text-ink min-h-[40px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[10px] border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 min-h-[40px]"
            >
              Save to Local Bank
            </button>
          </div>
        </form>
      )}

      {/* SRS Due Review Strip */}
      {stats.dueVocabCount > 0 && (
        <div className="rounded-xl border border-rule bg-accent-soft/55 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-accent-soft-ink tabular-nums">
            Spaced Repetition: <strong>{stats.dueVocabCount}</strong>{' '}
            {stats.dueVocabCount === 1 ? 'word is' : 'words are'} due for review today.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setStatusFilter('due');
                setSubView('flashcards');
                setCardIndex(0);
                setCardFlipped(false);
              }}
              className="rounded-[9px] border border-ink bg-ink px-3 py-1.5 text-xs font-semibold text-paper hover:opacity-90 min-h-[34px]"
            >
              Review Due Cards
            </button>
            <button
              type="button"
              onClick={() => {
                setSubView('quiz');
                handleStartQuiz(true);
              }}
              className="rounded-[9px] border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[34px]"
            >
              Quiz Due Words
            </button>
          </div>
        </div>
      )}

      {/* Level & Topic Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-rule">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                setPage(1);
                setCardIndex(0);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-[10px] border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                levelFilter === lvl
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-paper-2 border-rule text-ink-2 hover:border-ink/40'
              }`}
            >
              {levelCountsLabel(lvl)}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          <select
            aria-label="Filter by topic"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
              setCardIndex(0);
            }}
            className="rounded-[10px] border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink min-h-[40px]"
          >
            <option value="All">All Topics</option>
            {data.customVocab.length > 0 && <option value="Personal Deck">Personal Deck ({data.customVocab.length})</option>}
            {VOCAB_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {subView === 'bank' && (
            <>
              <select
                aria-label="Filter by mastery status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as StatusFilter);
                  setPage(1);
                }}
                className="rounded-[10px] border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink min-h-[40px]"
              >
                <option value="all">All Statuses</option>
                <option value="due">Due Today ({stats.dueVocabCount})</option>
                <option value="new">New</option>
                <option value="learning">In Review</option>
                <option value="mastered">Mastered</option>
                <option value="bookmarked">Bookmarked</option>
              </select>

              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder={`Search ${dynamicCounts.all.toLocaleString()} words...`}
                  className="w-full rounded-[10px] border border-rule bg-paper-2 pl-9 pr-3 py-2 text-sm sm:text-xs text-ink placeholder:text-muted min-h-[40px]"
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* MODE 1: WORD BANK (Hallmark Ink Editorial Lexicon Shelf) */}
      {subView === 'bank' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted tabular-nums">
            <span>
              Showing {filteredWords.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filteredWords.length)} of {filteredWords.length.toLocaleString()} matching words
            </span>
            <span>Tap status to cycle New → In Review → Mastered</span>
          </div>

          {paginatedWords.length === 0 ? (
            <div className="rounded-xl border border-rule bg-paper-2 p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-ink">
                No vocabulary entries match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLevelFilter('all');
                  setCategoryFilter('All');
                  setStatusFilter('all');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="rounded-[24px] border border-rule bg-paper-2 surface-card divide-y divide-rule overflow-hidden">
              {paginatedWords.map((item) => {
                const prog = data.vocabProgress[item.id];
                const status: VocabStatus = prog?.status ?? 'new';
                const bookmarked = Boolean(prog?.bookmarked);

                return (
                  <article
                    key={item.id}
                    className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start hover:bg-paper/65 transition-colors"
                  >
                    {/* Headword + IPA + Meta */}
                    <div className="lg:col-span-3 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-display text-xl font-bold text-ink leading-tight">{item.word}</h3>
                        <span className="font-mono text-xs text-accent-soft-ink bg-paper px-2 py-0.5 rounded-full border border-rule">
                          {item.ipa}
                        </span>
                      </div>
                      <p className="text-xs text-muted capitalize">
                        {item.level} · {item.category} · {item.pos}
                      </p>
                      {prog?.nextReviewDate && (
                        <p className="font-mono text-[11px] font-semibold text-accent">
                          {prog.nextReviewDate <= today ? 'Due for review today' : `Next review: ${prog.nextReviewDate}`}
                        </p>
                      )}
                    </div>

                    {/* Definition + Example */}
                    <div className="lg:col-span-6 space-y-1.5">
                      <p className="text-sm sm:text-[15px] text-ink leading-relaxed">
                        {item.definition}
                      </p>
                      <p className="text-sm text-muted italic leading-relaxed">
                        “{item.example}”
                      </p>
                    </div>

                    {/* Controls */}
                    <div className="lg:col-span-3 flex items-center lg:justify-end gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => handleCycleStatus(item.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors min-h-[38px] ${
                          status === 'mastered'
                            ? 'border border-accent/35 bg-accent-soft text-accent-soft-ink'
                            : status === 'learning'
                              ? 'border border-ink bg-ink text-paper'
                              : 'border border-rule bg-paper text-muted hover:text-ink hover:border-accent/50'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {status === 'mastered' ? 'Mastered' : status === 'learning' ? 'In Review' : 'Mark Learning'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => speakText(`${item.word}. ${item.example}`, { accent, rate: 0.92 })}
                        aria-label={`Pronounce ${item.word} and example`}
                        title="Listen to word and example"
                        className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-full border border-rule bg-paper text-ink-2 hover:text-accent hover:border-accent transition-colors"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleBookmark(item.id)}
                        aria-label={bookmarked ? `Remove ${item.word} bookmark` : `Bookmark ${item.word}`}
                        className={`min-h-[38px] min-w-[38px] flex items-center justify-center rounded-full border transition-colors ${
                          bookmarked
                            ? 'border-accent bg-accent-soft text-accent-soft-ink'
                            : 'border-rule bg-paper text-muted hover:text-ink hover:border-accent/50'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
                      </button>

                      {item.id.startsWith('custom-v-') && (
                        <button
                          type="button"
                          onClick={() => removeCustomVocab(item.id)}
                          aria-label={`Delete custom word ${item.word}`}
                          className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-full border border-rule bg-paper text-muted hover:text-err transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-3 border-t border-rule">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2 text-xs font-semibold text-ink disabled:opacity-45 hover:border-ink/40 min-h-[40px]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-xs text-muted tabular-nums">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2 text-xs font-semibold text-ink disabled:opacity-45 hover:border-ink/40 min-h-[40px]"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: FLASHCARDS */}
      {subView === 'flashcards' && activeCard && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-xs text-muted tabular-nums">
            <span>
              Card {(cardIndex % flashcardDeck.length) + 1} of {flashcardDeck.length} · Prioritizes unmastered words
            </span>
            <button
              type="button"
              onClick={() => {
                setCardIndex(0);
                setCardFlipped(false);
              }}
              className="inline-flex items-center gap-1 font-semibold text-ink hover:text-accent transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart deck</span>
            </button>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setCardFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setCardFlipped((f) => !f);
              }
            }}
            className="no-press relative overflow-hidden surface-float rounded-[28px] border border-rule bg-paper-2 p-7 sm:p-11 min-h-[350px] flex flex-col justify-between cursor-pointer hover:border-accent/60 transition-colors"
          >
            {/* Top Meadow Accent Ribbon */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#43b61c] via-[#7ae64d] to-[#2e9411]"
            />

            <div className="flex items-center justify-between gap-4 pb-4 border-b border-rule-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-paper border border-rule font-mono text-[11px] font-semibold text-muted capitalize">
                {activeCard.level} · {activeCard.category} · {activeCard.pos}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakText(cardFlipped ? `${activeCard.word}. ${activeCard.example}` : activeCard.word, {
                    accent,
                    rate: 0.9,
                  });
                }}
                aria-label="Pronounce flashcard"
                className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper px-3.5 py-1.5 text-xs font-bold text-ink hover:border-accent min-h-[38px]"
              >
                <Volume2 className="w-3.5 h-3.5 text-accent" />
                <span>Listen</span>
              </button>
            </div>

            <div className="my-8 text-center space-y-3">
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-ink tracking-tight">
                {activeCard.word}
              </h2>
              <p className="inline-flex items-center px-3 py-0.5 rounded-full bg-accent-soft text-accent-soft-ink font-mono text-sm">
                {activeCard.ipa}
              </p>

              {cardFlipped ? (
                <div className="pt-6 mt-6 border-t border-rule space-y-3 text-left max-w-lg mx-auto t-reveal">
                  <p className="text-base text-ink leading-relaxed">
                    {activeCard.definition}
                  </p>
                  <p className="text-[15px] text-ink-2 italic leading-relaxed pt-2.5 border-t border-rule-2">
                    “{activeCard.example}”
                  </p>
                </div>
              ) : (
                <div className="pt-4 space-y-3">
                  <div className="w-12 h-1 rounded-full bg-accent-soft mx-auto" aria-hidden="true" />
                  <p className="text-xs text-muted">
                    Tap card or press Space to reveal meaning and example
                  </p>
                </div>
              )}
            </div>

            <div className="text-center font-mono text-[11px] text-muted pt-3 border-t border-rule-2">
              {cardFlipped ? 'Rate your recall below' : 'Try recalling the definition and using it in a sentence'}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => handleRateCard('learning', false)}
              className="rounded-full border border-rule bg-paper-2 surface-card py-3 px-3 sm:px-4 text-xs sm:text-sm font-bold text-warn-ink hover:border-warn/60 transition-colors min-h-[48px]"
            >
              1 · Again
            </button>
            <button
              type="button"
              onClick={() => handleRateCard('learning', true)}
              className="rounded-full border border-rule bg-paper-2 surface-card py-3 px-3 sm:px-4 text-xs sm:text-sm font-bold text-ink hover:border-accent/60 transition-colors min-h-[48px]"
            >
              2 · Learning
            </button>
            <button
              type="button"
              onClick={() => handleRateCard('mastered', true)}
              className="btn-meadow rounded-full py-3 px-3 sm:px-4 text-xs sm:text-sm font-bold min-h-[48px]"
            >
              3 · Mastered
            </button>
          </div>
          <p className="text-center font-mono text-[11px] text-muted">
            Shortcuts: Space = Flip · A = Listen · 1 / 2 / 3 = Rate recall
          </p>
        </div>
      )}

      {/* MODE 3: INTERACTIVE VOCABULARY QUIZ */}
      {subView === 'quiz' && (
        <div className="max-w-2xl mx-auto">
          {!quizQuestions ? (
            <div className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold text-ink">Configure Vocabulary Quiz</h2>
                <p className="text-sm text-ink-2 leading-relaxed">
                  Generates interactive questions directly from all {filteredWords.length.toLocaleString()} words in your selected level & topic—100% offline.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <span className="block text-xs font-semibold text-ink mb-2">
                    Question Format
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {(
                      [
                        { id: 'mixed', label: 'Mixed All' },
                        { id: 'definition', label: 'Definition' },
                        { id: 'cloze', label: 'Context Cloze' },
                        { id: 'listening', label: 'Listening' },
                        { id: 'typing', label: 'Type Spelling' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setQuizMode(m.id)}
                        className={`rounded-[10px] border py-2.5 px-3 text-xs font-semibold transition-colors min-h-[44px] ${
                          quizMode === m.id
                            ? 'border-accent bg-accent-soft text-accent-soft-ink'
                            : 'border-rule bg-paper text-ink-2 hover:border-ink/40'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-ink mb-2">
                    Session Length
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[10, 20, 30].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setQuizCount(num)}
                        className={`rounded-[10px] border py-2.5 px-3 text-xs font-semibold font-mono tabular-nums transition-colors min-h-[44px] ${
                          quizCount === num
                            ? 'border-accent bg-accent-soft text-accent-soft-ink'
                            : 'border-rule bg-paper text-ink-2 hover:border-ink/40'
                        }`}
                      >
                        {num} Questions
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={focusUnmastered}
                    onChange={(e) => setFocusUnmastered(e.target.checked)}
                    className="h-4 w-4 rounded border-rule accent-[var(--color-accent)]"
                  />
                  <span className="text-sm text-ink-2">
                    Prioritize words I haven’t mastered yet
                  </span>
                </label>
              </div>

              <button
                type="button"
                onClick={() => handleStartQuiz(false)}
                className="w-full rounded-[10px] border border-ink bg-ink py-3 px-6 text-sm font-semibold text-paper hover:opacity-90 transition-opacity min-h-[48px]"
              >
                Start {quizCount}-Question Quiz
              </button>
            </div>
          ) : quizFinished ? (
            <div className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-8 text-center space-y-5">
              <p className="text-xs font-semibold text-muted">Vocabulary Quiz Complete</p>
              <h2 className="font-display text-5xl font-bold text-ink tabular-nums">
                {Math.round((quizScore / quizQuestions.length) * 100)}%
              </h2>
              <p className="text-sm text-ink-2 tabular-nums max-w-md mx-auto">
                You answered {quizScore} out of {quizQuestions.length} questions accurately. Every answer updated your spaced-repetition schedule.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleStartQuiz(false)}
                  className="rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                >
                  New Quiz Round
                </button>
                <button
                  type="button"
                  onClick={() => setQuizQuestions(null)}
                  className="rounded-[10px] border border-rule bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/40 min-h-[44px]"
                >
                  Change Settings
                </button>
              </div>
            </div>
          ) : (
            (() => {
              const q = quizQuestions[quizIdx];
              const isTypingMode = quizMode === 'typing';
              const isAnswered = isTypingMode ? typedChecked : selectedOption !== null;
              const isCorrect = isTypingMode ? typedCorrect : selectedOption === q.correctIndex;
              const spellingClue = q.wordItem.word
                .split(' ')
                .map((part) => (part.length <= 2 ? part : `${part[0]}${'_'.repeat(part.length - 1)}`))
                .join(' ');

              return (
                <div className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between gap-4 text-xs text-muted tabular-nums">
                    <span className="capitalize">
                      Question {quizIdx + 1} of {quizQuestions.length} ·{' '}
                      {isTypingMode ? 'active spelling' : q.mode} · {q.wordItem.level}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuizQuestions(null)}
                      className="font-semibold text-ink hover:text-accent transition-colors"
                    >
                      Exit Quiz
                    </button>
                  </div>

                  {/* Progress bar */}
                  <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
                    <div
                      style={{ width: `${((quizIdx + (isAnswered ? 1 : 0)) / quizQuestions.length) * 100}%` }}
                      className="h-full bg-accent transition-all duration-200"
                    />
                  </div>

                  {isTypingMode ? (
                    <>
                      <div className="space-y-3">
                        <p className="font-mono text-xs text-muted capitalize">
                          {q.wordItem.pos} · {q.wordItem.category} · {q.wordItem.ipa}
                        </p>
                        <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                          Type the English word that matches this definition:
                        </h3>
                        <p className="text-base text-ink-2 leading-relaxed rounded-[10px] border border-rule bg-paper p-4">
                          {q.wordItem.definition}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => speakText(q.wordItem.word, { accent, rate: 0.88 })}
                            className="inline-flex items-center gap-1.5 rounded-[9px] border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[36px]"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-accent" />
                            <span>Audio Clue</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowTypingHint((v) => !v)}
                            className="inline-flex items-center gap-1.5 rounded-[9px] border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink-2 hover:border-ink/40 min-h-[36px]"
                          >
                            {showTypingHint ? (
                              <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                              <Eye className="w-3.5 h-3.5" />
                            )}
                            <span>{showTypingHint ? 'Hide Letters' : 'Letter Clue'}</span>
                          </button>
                          {showTypingHint && (
                            <span className="font-mono text-xs text-accent tracking-wider">
                              {spellingClue} ({q.wordItem.word.length} chars)
                            </span>
                          )}
                        </div>
                      </div>

                      <form onSubmit={handleCheckTypingAnswer} className="space-y-3">
                        <label htmlFor="vocab-spelling-input" className="sr-only">
                          Type the matching English word
                        </label>
                        <input
                          ref={typingInputRef}
                          id="vocab-spelling-input"
                          type="text"
                          autoComplete="off"
                          spellCheck={false}
                          disabled={typedChecked}
                          value={typedAnswer}
                          onChange={(e) => setTypedAnswer(e.target.value)}
                          placeholder="Type the exact English word and press Enter..."
                          className="w-full rounded-[10px] border border-rule bg-paper px-4 py-3 text-base font-medium text-ink placeholder:text-muted min-h-[48px]"
                        />
                        {!typedChecked && (
                          <button
                            type="submit"
                            disabled={!typedAnswer.trim()}
                            className="w-full rounded-[10px] border border-ink bg-ink py-2.5 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-45 min-h-[44px]"
                          >
                            Check Spelling
                          </button>
                        )}
                      </form>
                    </>
                  ) : (
                    <>
                      <div className="space-y-3">
                        <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                          {q.prompt}
                        </h3>

                        {q.mode === 'listening' ? (
                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            <button
                              type="button"
                              onClick={() => speakText(q.wordItem.word, { accent, rate: 0.9 })}
                              className="inline-flex items-center gap-2 rounded-[10px] border border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                            >
                              <Volume2 className="w-4 h-4" />
                              <span>Play Word</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => speakText(q.wordItem.word, { accent, rate: 0.65 })}
                              className="inline-flex items-center gap-2 rounded-[10px] border border-rule bg-paper px-4 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[44px]"
                            >
                              <span>Play Slowly (0.65x)</span>
                            </button>
                            <span className="font-mono text-xs text-muted">{q.subPrompt}</span>
                          </div>
                        ) : (
                          q.subPrompt && (
                            <p className="text-sm text-ink-2 leading-relaxed">{q.subPrompt}</p>
                          )
                        )}
                      </div>

                      <div className="space-y-2.5">
                        {q.options.map((opt, idx) => {
                          let stateClass =
                            'border-rule bg-paper hover:border-ink/50 text-ink';
                          if (isAnswered) {
                            if (idx === q.correctIndex) {
                              stateClass =
                                'border-ok bg-ok-soft text-ok-ink font-semibold';
                            } else if (idx === selectedOption) {
                              stateClass =
                                'border-err bg-err-soft text-err-ink';
                            } else {
                              stateClass =
                                'border-rule bg-paper opacity-55 text-muted';
                            }
                          }

                          return (
                            <button
                              key={`${q.id}-opt-${idx}`}
                              type="button"
                              disabled={isAnswered}
                              onClick={() => handleAnswerQuiz(idx)}
                              className={`w-full flex items-center justify-between gap-3 rounded-[10px] border px-4 py-3.5 text-left text-sm transition-colors min-h-[48px] ${stateClass}`}
                            >
                              <span className="flex items-baseline gap-2.5">
                                <span className="font-mono text-xs text-muted">{idx + 1}.</span>
                                <span>{opt}</span>
                              </span>
                              {isAnswered && idx === q.correctIndex && (
                                <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                              )}
                              {isAnswered && idx === selectedOption && idx !== q.correctIndex && (
                                <XCircle className="w-4 h-4 text-err shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {isAnswered && (
                    <div className="rounded-[10px] border border-rule bg-paper p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            isCorrect ? 'text-ok' : 'text-err'
                          }`}
                        >
                          {isCorrect
                            ? 'Correct (+5 XP)'
                            : isTypingMode
                              ? `Exact spelling: “${q.wordItem.word}”`
                              : 'Review this word'}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(`${q.wordItem.word}. ${q.wordItem.example}`, { accent, rate: 0.92 })
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-accent" />
                          <span>Hear example</span>
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                        {q.explanation}
                      </p>
                      <button
                        type="button"
                        onClick={handleNextQuizQuestion}
                        className="w-full rounded-[10px] border border-ink bg-ink py-2.5 text-sm font-semibold text-paper hover:opacity-90 transition-opacity min-h-[44px]"
                      >
                        {quizIdx + 1 >= quizQuestions.length ? 'See Results' : 'Next Question'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })()
          )}
        </div>
      )}
      {/* MODE 4: MATCH SPRINT (6-PAIR FAST ACTIVE RECALL) */}
      {subView === 'match' && (
        <div className="max-w-4xl mx-auto space-y-5">
          <div className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-5 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule">
              <div>
                <p className="font-mono text-xs text-muted tabular-nums">
                  {matchMatchedIds.length} / {matchPairs.length} paired · {matchMistakes} {matchMistakes === 1 ? 'miss' : 'misses'}
                  {matchBestSec !== null ? ` · Best ${String(Math.floor(matchBestSec / 60)).padStart(2, '0')}:${String(matchBestSec % 60).padStart(2, '0')}` : ''}
                </p>
                <h2 className="font-display text-2xl font-semibold text-ink mt-0.5">
                  Match each English word with its definition
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-lg font-semibold text-accent tabular-nums">
                  {String(Math.floor(matchSeconds / 60)).padStart(2, '0')}:
                  {String(matchSeconds % 60).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={startMatchRound}
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink hover:border-ink/40 min-h-[38px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>New Round</span>
                </button>
              </div>
            </div>

            {matchCompleted ? (
              <div className="rounded-xl border border-rule bg-paper p-7 text-center space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Sprint Cleared
                </p>
                <p className="font-display text-5xl font-semibold text-ink tabular-nums">
                  {String(Math.floor(matchSeconds / 60)).padStart(2, '0')}:
                  {String(matchSeconds % 60).padStart(2, '0')}
                </p>
                <p className="text-sm text-ink-2 tabular-nums">
                  Matched all {matchPairs.length} pairs with {matchMistakes} {matchMistakes === 1 ? 'miss' : 'misses'}. Every matched word updated your spaced-repetition schedule (+{matchPairs.length * 5} XP).
                </p>
                <button
                  type="button"
                  onClick={startMatchRound}
                  className="rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                >
                  Start Next 6-Pair Round
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Column: Headwords */}
                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    1. Select a Word
                  </p>
                  {matchPairs.map((item) => {
                    const matched = matchMatchedIds.includes(item.id);
                    const selected = matchSelectedWordId === item.id;
                    const wrong = matchWrongPair?.wordId === item.id;
                    return (
                      <div
                        key={`mw-${item.id}`}
                        className={`flex items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 transition-colors min-h-[56px] ${
                          matched
                            ? 'border-accent/30 bg-accent-soft/45 opacity-55'
                            : wrong
                              ? 'border-err bg-err-soft text-err-ink'
                              : selected
                                ? 'border-ink bg-ink text-paper'
                                : 'border-rule bg-paper text-ink hover:border-ink/50'
                        }`}
                      >
                        <button
                          type="button"
                          disabled={matched}
                          onClick={() => setMatchSelectedWordId(item.id)}
                          className="flex-1 text-left flex items-baseline gap-2.5 flex-wrap"
                        >
                          <span className="font-display text-lg font-semibold leading-tight">
                            {item.word}
                          </span>
                          <span
                            className={`font-mono text-xs ${
                              selected ? 'text-paper/75' : 'text-muted'
                            }`}
                          >
                            {item.ipa}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakText(item.word, { accent, rate: 0.9 });
                          }}
                          aria-label={`Pronounce ${item.word}`}
                          className={`min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg border transition-colors shrink-0 ${
                            selected
                              ? 'border-paper/25 text-paper hover:bg-paper/10'
                              : 'border-rule bg-paper-2 text-muted hover:text-accent'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Right Column: Shuffled Definitions */}
                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    2. Match Its Definition
                  </p>
                  {matchDefOrder.map((item) => {
                    const matched = matchMatchedIds.includes(item.id);
                    const wrong = matchWrongPair?.defId === item.id;
                    return (
                      <button
                        key={`md-${item.id}`}
                        type="button"
                        disabled={matched || !matchSelectedWordId}
                        onClick={() => handleSelectMatchDef(item)}
                        className={`w-full rounded-[10px] border px-4 py-3 text-left text-xs sm:text-sm leading-relaxed transition-colors min-h-[56px] flex items-center justify-between gap-2 ${
                          matched
                            ? 'border-accent/30 bg-accent-soft/45 text-muted opacity-55'
                            : wrong
                              ? 'border-err bg-err-soft text-err-ink'
                              : matchSelectedWordId
                                ? 'border-rule bg-paper text-ink hover:border-accent hover:bg-accent-soft/25 cursor-pointer'
                                : 'border-rule bg-paper text-ink-2 opacity-80'
                        }`}
                      >
                        <span>{item.definition}</span>
                        {matched && <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
