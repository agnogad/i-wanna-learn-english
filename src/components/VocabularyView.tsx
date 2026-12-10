import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Headphones,
  Layers,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  SkipBack,
  SkipForward,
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
import { speakText, stopSpeaking } from '../utils/speech';
import { useI18n } from '../i18n';
import { motion } from 'motion/react';
import {
  AudioWaveBars,
  CelebrationBurst,
  CollapsePanel,
  EASE_OUT_EXPO,
  SNAPPY_SPRING,
  TAB_SPRING,
} from './MotionPrimitives';
import { SwipeableFlashcard } from './SwipeableFlashcard';
import { DeckManagerModal } from './DeckManagerModal';

interface VocabularyViewProps {
  store: AppStore;
  initialLevel?: Level | 'all';
  isActive?: boolean;
  modalOpen?: boolean;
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

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  store,
  initialLevel = 'all',
  isActive = true,
  modalOpen = false,
}) => {
  const { data, stats, updateVocabProgress, addCustomVocab, removeCustomVocab } = store;
  const { t, lang, levelLabel } = useI18n();
  const isTr = lang === 'tr';
  const today = getTodayKey();

  const [subView, setSubView] = useState<VocabSubView>('bank');
  const [levelFilter, setLevelFilter] = useState<Level | 'all'>(initialLevel);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [accent, setAccent] = useState<'en-US' | 'en-GB'>(() => data.audioPrefs.accent || 'en-US');
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    setLevelFilter(initialLevel);
    setPage(1);
  }, [initialLevel]);

  // Add custom word form & deck manager
  const [showAddWord, setShowAddWord] = useState<boolean>(false);
  const [deckManagerOpen, setDeckManagerOpen] = useState<boolean>(false);
  const [newWord, setNewWord] = useState<string>('');
  const [newPos, setNewPos] = useState<VocabItem['pos']>('noun');
  const [newLevel, setNewLevel] = useState<Level>('intermediate');
  const [newDeck, setNewDeck] = useState<string>(data.customDecks[0] ?? 'Personal Deck');
  const [newIpa, setNewIpa] = useState<string>('');
  const [newDef, setNewDef] = useState<string>('');
  const [newExample, setNewExample] = useState<string>('');
  const [addError, setAddError] = useState<string | null>(null);

  // Flashcard & audio playback state
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [cardFlipped, setCardFlipped] = useState<boolean>(false);
  const [flashcardSlow, setFlashcardSlow] = useState<boolean>(false);
  const [speakingWordId, setSpeakingWordId] = useState<string | null>(null);

  // Hands-Free Audio Study Playlist state
  const [playlistPlaying, setPlaylistPlaying] = useState<boolean>(false);
  const [playlistIdx, setPlaylistIdx] = useState<number>(0);
  const [playlistIncludeExample, setPlaylistIncludeExample] = useState<boolean>(true);
  const [playlistRate, setPlaylistRate] = useState<number>(0.94);
  const playlistGenRef = useRef<number>(0);
  const playlistTimerRef = useRef<number | null>(null);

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
    const q = deferredSearchQuery.trim().toLowerCase();
    return combinedVocab.filter((item) => {
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;

      if (statusFilter !== 'all') {
        const prog = data.vocabProgress[item.id];
        const status: VocabStatus = prog?.status ?? 'new';
        if (statusFilter === 'bookmarked' && !prog?.bookmarked) return false;
        if (statusFilter === 'due' && !(prog?.nextReviewDate && prog.nextReviewDate <= today)) {
          return false;
        }
        if (
          statusFilter !== 'bookmarked' &&
          statusFilter !== 'due' &&
          status !== statusFilter
        ) {
          return false;
        }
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
  }, [combinedVocab, levelFilter, categoryFilter, statusFilter, deferredSearchQuery, data.vocabProgress, today]);

  const totalPages = Math.max(1, Math.ceil(filteredWords.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedWords = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredWords.slice(start, start + PAGE_SIZE);
  }, [filteredWords, safePage]);

  const flashcardDeck = useMemo(() => {
    if (subView !== 'flashcards') return [];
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
  }, [subView, filteredWords, combinedVocab, data.vocabProgress, today]);

  const activeCard: VocabItem | undefined =
    flashcardDeck.length > 0 ? flashcardDeck[cardIndex % flashcardDeck.length] : undefined;

  const playlistRateRef = useRef<number>(playlistRate);
  const playlistIncludeExampleRef = useRef<boolean>(playlistIncludeExample);
  playlistRateRef.current = playlistRate;
  playlistIncludeExampleRef.current = playlistIncludeExample;

  const stopAudioPlaylist = () => {
    playlistGenRef.current += 1;
    if (playlistTimerRef.current !== null) {
      window.clearTimeout(playlistTimerRef.current);
      playlistTimerRef.current = null;
    }
    stopSpeaking();
    setPlaylistPlaying(false);
    setSpeakingWordId(null);
  };

  const playPlaylistFrom = (startIndex: number) => {
    if (filteredWords.length === 0) return;
    const bounded = ((startIndex % filteredWords.length) + filteredWords.length) % filteredWords.length;
    playlistGenRef.current += 1;
    const myGen = playlistGenRef.current;
    if (playlistTimerRef.current !== null) {
      window.clearTimeout(playlistTimerRef.current);
      playlistTimerRef.current = null;
    }

    const item = filteredWords[bounded];
    setPlaylistPlaying(true);
    setPlaylistIdx(bounded);
    setSpeakingWordId(item.id);
    const targetPage = Math.floor(bounded / PAGE_SIZE) + 1;
    setPage(targetPage);

    const script = playlistIncludeExampleRef.current
      ? `${item.word}. ${item.definition} Example: ${item.example}`
      : `${item.word}. ${item.definition}`;

    speakText(script, {
      accent,
      rate: playlistRateRef.current,
      onEnd: () => {
        if (playlistGenRef.current !== myGen) return;
        const nextIdx = bounded + 1;
        if (nextIdx >= filteredWords.length) {
          setPlaylistPlaying(false);
          setSpeakingWordId(null);
          return;
        }
        playlistTimerRef.current = window.setTimeout(() => {
          if (playlistGenRef.current !== myGen) return;
          playPlaylistFrom(nextIdx);
        }, 850);
      },
      onError: () => {
        if (playlistGenRef.current !== myGen) return;
        setPlaylistPlaying(false);
        setSpeakingWordId(null);
      },
    });
  };

  useEffect(() => {
    if (!isActive || subView !== 'bank') {
      stopAudioPlaylist();
    }
  }, [isActive, subView]);

  useEffect(() => {
    stopAudioPlaylist();
    setPlaylistIdx(0);
  }, [levelFilter, categoryFilter, statusFilter, deferredSearchQuery]);

  useEffect(() => {
    return () => {
      playlistGenRef.current += 1;
      if (playlistTimerRef.current !== null) {
        window.clearTimeout(playlistTimerRef.current);
      }
      stopSpeaking();
    };
  }, []);

  const currentPlaylistWord: VocabItem | undefined =
    filteredWords.length > 0 ? filteredWords[playlistIdx % filteredWords.length] : undefined;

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
      category: newDeck || 'Personal Deck',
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
    if (!isActive || subView !== 'match' || matchPairs.length === 0 || matchCompleted) return;
    const id = window.setInterval(() => {
      setMatchSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isActive, subView, matchPairs.length, matchCompleted]);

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
  // Strictly active only when Vocabulary tab is visible and no modal/drawer is open
  const keyHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyHandlerRef.current = (e: KeyboardEvent) => {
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
          rate: flashcardSlow ? 0.75 : 0.92,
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

  const shortcutsEnabled =
    isActive && !modalOpen && !deckManagerOpen && (subView === 'flashcards' || subView === 'quiz');

  useEffect(() => {
    if (!shortcutsEnabled) return;
    const listener = (e: KeyboardEvent) => keyHandlerRef.current(e);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [shortcutsEnabled]);

  const levelCountsLabel = (lvl: Level | 'all') => {
    if (lvl === 'all') return `${t('common.all')} (${dynamicCounts.all})`;
    if (lvl === 'beginner') return `${levelLabel('beginner')} (${dynamicCounts.beginner})`;
    if (lvl === 'intermediate') return `${levelLabel('intermediate')} (${dynamicCounts.intermediate})`;
    return `${levelLabel('advanced')} (${dynamicCounts.advanced})`;
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-rule/80">
        <div className="space-y-1">
          <p className="font-mono text-[11px] sm:text-xs text-muted tabular-nums">
            {t('vocab.metaBar', { count: dynamicCounts.all.toLocaleString() })}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            {t('vocab.title')}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddWord((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink hover:border-accent/55 transition-colors whitespace-nowrap min-h-[38px]"
          >
            <Plus className="w-3.5 h-3.5 text-accent" />
            <span>{t('vocab.addWord')}</span>
          </button>

          <button
            type="button"
            onClick={() => setDeckManagerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink hover:border-accent/55 transition-colors whitespace-nowrap min-h-[38px]"
          >
            <Layers className="w-3.5 h-3.5 text-accent" />
            <span>{t('decks.openBtn')}</span>
          </button>

          {/* Accent Switch */}
          <div className="inline-flex items-center p-1 rounded-xl border border-rule/75 bg-paper-3/65">
            {(['en-US', 'en-GB'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setAccent(code)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[30px] ${
                  accent === code
                    ? 'bg-paper-2 text-ink shadow-xs border border-rule/80'
                    : 'text-muted hover:text-ink border border-transparent'
                }`}
              >
                {code === 'en-US' ? 'US' : 'UK'}
              </button>
            ))}
          </div>

          {/* Sub-view Switcher with animated shared layoutId pill */}
          <div className="inline-flex items-center p-1 rounded-xl border border-rule/75 bg-paper-3/65 overflow-x-auto no-scrollbar max-w-full">
            {(
              [
                { id: 'bank', label: t('vocab.subBank') },
                { id: 'flashcards', label: t('vocab.subFlashcards') },
                { id: 'quiz', label: t('vocab.subQuiz') },
                { id: 'match', label: t('vocab.subMatch') },
              ] as const
            ).map((tab) => {
              const active = subView === tab.id;
              return (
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
                  className={`no-press relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[32px] ${
                    active ? 'text-accent-ink font-semibold' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="vocab-subview-pill"
                      transition={TAB_SPRING}
                      className="absolute inset-0 rounded-lg bg-accent shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Custom Word Local Form */}
      <CollapsePanel open={showAddWord}>
        <form
          onSubmit={handleAddCustomWord}
          className="rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-bold text-ink">{t('vocab.addPersonalTitle')}</h2>
            <button
              type="button"
              onClick={() => setShowAddWord(false)}
              aria-label={t('common.close')}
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
              className="sm:col-span-2 rounded-xl border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted min-h-[42px]"
            />
            <select
              aria-label="Part of speech"
              value={newPos}
              onChange={(e) => setNewPos(e.target.value as VocabItem['pos'])}
              className="rounded-xl border border-rule bg-paper px-3 py-2 text-sm text-ink min-h-[42px]"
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
              className="rounded-xl border border-rule bg-paper px-3 py-2 text-sm text-ink min-h-[42px]"
            >
              <option value="beginner">{levelLabel('beginner')}</option>
              <option value="intermediate">{levelLabel('intermediate')}</option>
              <option value="advanced">{levelLabel('advanced')}</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={newDef}
              onChange={(e) => setNewDef(e.target.value)}
              placeholder="Clear English definition *"
              className="sm:col-span-2 rounded-xl border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted min-h-[42px]"
            />
            <input
              type="text"
              value={newIpa}
              onChange={(e) => setNewIpa(e.target.value)}
              placeholder="IPA (optional, e.g. /ˈluːsɪd/)"
              className="rounded-xl border border-rule bg-paper px-3 py-2 text-sm font-mono text-ink placeholder:text-muted min-h-[42px]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={newExample}
              onChange={(e) => setNewExample(e.target.value)}
              placeholder="Natural example sentence (optional)"
              className="sm:col-span-2 rounded-xl border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted min-h-[42px]"
            />
            <select
              aria-label={t('decks.chooseDeck')}
              value={newDeck}
              onChange={(e) => setNewDeck(e.target.value)}
              className="rounded-xl border border-rule bg-paper px-3 py-2 text-sm text-ink min-h-[42px]"
            >
              {data.customDecks.map((deck) => (
                <option key={deck} value={deck}>
                  {deck}
                </option>
              ))}
            </select>
          </div>
          {addError && <p className="text-xs font-semibold text-err">{addError}</p>}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddWord(false)}
              className="rounded-xl border border-rule bg-paper px-4 py-2 text-xs font-semibold text-ink min-h-[40px]"
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              className="btn-meadow rounded-full px-5 py-2 text-xs font-bold min-h-[40px]"
            >
              {t('vocab.saveToBank')}
            </button>
          </div>
        </form>
      </CollapsePanel>

      {/* SRS Due Review Strip */}
      {stats.dueVocabCount > 0 && (
        <div className="rounded-2xl border border-rule bg-accent-soft/55 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-accent-soft-ink tabular-nums">
            {t('vocab.dueStrip', { count: stats.dueVocabCount })}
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
              className="rounded-xl border border-ink bg-ink px-3 py-1.5 text-xs font-semibold text-paper hover:opacity-90 min-h-[34px]"
            >
              {t('vocab.reviewDueCards')}
            </button>
            <button
              type="button"
              onClick={() => {
                setSubView('quiz');
                handleStartQuiz(true);
              }}
              className="rounded-xl border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[34px]"
            >
              {t('vocab.quizDueWords')}
            </button>
          </div>
        </div>
      )}

      {/* Level & Topic Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-rule/80">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                setPage(1);
                setCardIndex(0);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                levelFilter === lvl
                  ? 'bg-accent text-accent-ink border-accent'
                  : 'bg-paper-2 border-rule text-ink-2 hover:border-accent/50'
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
            className="rounded-xl border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink min-h-[38px]"
          >
            <option value="All">{t('vocab.allTopics')}</option>
            {data.customDecks.map((deck) => {
              const count = data.customVocab.filter((w) => w.category === deck).length;
              if (count === 0 && deck !== 'Personal Deck') return null;
              if (count === 0 && data.customVocab.length === 0) return null;
              return (
                <option key={`deck-${deck}`} value={deck}>
                  ★ {deck} ({count})
                </option>
              );
            })}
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
                className="rounded-xl border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink min-h-[38px]"
              >
                <option value="all">{t('vocab.allStatuses')}</option>
                <option value="due">{t('vocab.dueTodayCount', { count: stats.dueVocabCount })}</option>
                <option value="new">{t('vocab.statusNew')}</option>
                <option value="learning">{t('vocab.statusLearning')}</option>
                <option value="mastered">{t('vocab.statusMastered')}</option>
                <option value="bookmarked">{t('vocab.statusSaved')}</option>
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
                  placeholder={t('vocab.searchPlaceholder')}
                  className="w-full rounded-xl border border-rule bg-paper-2 pl-9 pr-3 py-2 text-sm sm:text-xs text-ink placeholder:text-muted min-h-[38px]"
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
              {filteredWords.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filteredWords.length)} / {filteredWords.length.toLocaleString()} {t('common.words')}
            </span>
            {(levelFilter !== 'all' || categoryFilter !== 'All' || statusFilter !== 'all' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setLevelFilter('all');
                  setCategoryFilter('All');
                  setStatusFilter('all');
                  setSearchQuery('');
                  setPage(1);
                }}
                className="font-semibold text-accent hover:underline underline-offset-4"
              >
                {t('vocab.resetFilters')}
              </button>
            )}
          </div>

          {/* Hands-Free Audio Study Playlist Strip */}
          {filteredWords.length > 0 && (
            <div className="rounded-2xl border border-rule bg-paper-2 surface-card px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    if (playlistPlaying) {
                      stopAudioPlaylist();
                    } else {
                      playPlaylistFrom(playlistIdx);
                    }
                  }}
                  aria-label={playlistPlaying ? 'Pause audio study playlist' : 'Play audio study playlist'}
                  className="btn-meadow shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                >
                  {playlistPlaying ? (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
                  )}
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Headphones className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-ink truncate">
                      {playlistPlaying && currentPlaylistWord
                        ? currentPlaylistWord.word
                        : isTr
                          ? 'Eller Serbest Sesli Dinleme'
                          : 'Hands-Free Audio Playlist'}
                    </span>
                    {playlistPlaying && currentPlaylistWord && (
                      <span className="font-mono text-[11px] text-accent truncate hidden sm:inline">
                        {currentPlaylistWord.ipa}
                      </span>
                    )}
                    <span className="font-mono text-[11px] text-muted tabular-nums shrink-0">
                      · {Math.min(playlistIdx + 1, filteredWords.length)}/{filteredWords.length}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted truncate mt-0.5">
                    {playlistPlaying && currentPlaylistWord
                      ? currentPlaylistWord.definition
                      : isTr
                        ? 'Filtrelenen tüm kelimeleri arka arkaya sesli dinle (yolculuk ve tekrar için ideal).'
                        : 'Listen sequentially through your filtered word list—ideal for commutes & passive review.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 flex-wrap sm:flex-nowrap">
                {playlistPlaying && (
                  <span className="mr-1 hidden md:inline-flex">
                    <AudioWaveBars active className="text-accent" />
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => playPlaylistFrom(playlistIdx - 1)}
                  aria-label={isTr ? 'Önceki kelime' : 'Previous word'}
                  className="w-9 h-9 rounded-xl border border-rule bg-paper text-ink-2 hover:text-ink hover:border-accent/50 flex items-center justify-center transition-colors"
                >
                  <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => playPlaylistFrom(playlistIdx + 1)}
                  aria-label={isTr ? 'Sonraki kelime' : 'Next word'}
                  className="w-9 h-9 rounded-xl border border-rule bg-paper text-ink-2 hover:text-ink hover:border-accent/50 flex items-center justify-center transition-colors"
                >
                  <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setPlaylistRate((r) => (r < 0.9 ? 0.94 : 0.76))}
                  className="rounded-xl border border-rule bg-paper px-2.5 py-1.5 font-mono text-[11px] font-semibold text-ink hover:border-accent/50 min-h-[36px] tabular-nums whitespace-nowrap shrink-0"
                >
                  {playlistRate < 0.9 ? '0.8×' : '1.0×'}
                </button>
                <button
                  type="button"
                  onClick={() => setPlaylistIncludeExample((v) => !v)}
                  className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold min-h-[36px] whitespace-nowrap shrink-0 transition-colors ${
                    playlistIncludeExample
                      ? 'border-accent/40 bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper text-muted hover:text-ink'
                  }`}
                >
                  {isTr ? (playlistIncludeExample ? 'Örnek: Açık' : 'Örnek: Kapalı') : (playlistIncludeExample ? 'Examples: On' : 'Examples: Off')}
                </button>
              </div>
            </div>
          )}

          {paginatedWords.length === 0 ? (
            <div className="rounded-xl border border-rule bg-paper-2 p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-ink">
                {t('vocab.noWordsMatch')}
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
                {t('vocab.resetFilters')}
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border border-rule bg-paper-2 surface-card divide-y divide-rule overflow-hidden">
              {paginatedWords.map((item) => {
                const prog = data.vocabProgress[item.id];
                const status: VocabStatus = prog?.status ?? 'new';
                const bookmarked = Boolean(prog?.bookmarked);
                const isNowPlaying = playlistPlaying && speakingWordId === item.id;

                return (
                  <article
                    key={item.id}
                    className={`vocab-row p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start transition-colors ${
                      isNowPlaying ? 'bg-accent-soft/35' : 'hover:bg-paper/65'
                    }`}
                  >
                    {/* Headword + IPA + Meta */}
                    <div className="lg:col-span-3 space-y-1">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <h3 className="font-display text-xl font-bold text-ink leading-tight">{item.word}</h3>
                        <span className="font-mono text-xs text-muted">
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
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors min-h-[36px] ${
                          status === 'mastered'
                            ? 'border border-accent/35 bg-accent-soft text-accent-soft-ink'
                            : status === 'learning'
                              ? 'border border-rule bg-paper-3 text-ink'
                              : 'border border-rule bg-paper text-muted hover:text-ink hover:border-accent/50'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {status === 'mastered'
                            ? t('vocab.statusMastered')
                            : status === 'learning'
                              ? t('vocab.statusLearning')
                              : t('vocab.markLearning')}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSpeakingWordId(item.id);
                          speakText(`${item.word}. ${item.example}`, {
                            accent,
                            rate: 0.92,
                            onEnd: () => setSpeakingWordId((cur) => (cur === item.id ? null : cur)),
                            onError: () => setSpeakingWordId((cur) => (cur === item.id ? null : cur)),
                          });
                        }}
                        aria-label={`Pronounce ${item.word} and example`}
                        title="Listen to word and example"
                        className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border transition-colors ${
                          speakingWordId === item.id
                            ? 'border-accent bg-accent-soft text-accent'
                            : 'border-rule bg-paper text-ink-2 hover:text-accent hover:border-accent'
                        }`}
                      >
                        {speakingWordId === item.id ? (
                          <AudioWaveBars active className="text-accent" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleBookmark(item.id)}
                        aria-label={bookmarked ? `Remove ${item.word} bookmark` : `Bookmark ${item.word}`}
                        className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border transition-colors ${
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
                          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border border-rule bg-paper text-muted hover:text-err transition-colors"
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
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink disabled:opacity-45 hover:border-accent/60 min-h-[42px] surface-card transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{t('common.previous')}</span>
              </button>
              <span className="font-mono text-xs text-muted tabular-nums">
                {t('vocab.pageInfo', { cur: safePage, total: totalPages })}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink disabled:opacity-45 hover:border-accent/60 min-h-[42px] surface-card transition-colors"
              >
                <span>{t('common.next')}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: FLASHCARDS */}
      {subView === 'flashcards' && activeCard && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted tabular-nums">
              <span className="font-mono font-semibold text-ink">
                {(cardIndex % flashcardDeck.length) + 1} / {flashcardDeck.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFlashcardSlow((v) => !v)}
                  aria-pressed={flashcardSlow}
                  className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1 text-[11px] font-mono font-semibold transition-colors min-h-[32px] ${
                    flashcardSlow
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper-2 text-muted hover:text-ink'
                  }`}
                >
                  {flashcardSlow ? t('vocab.slowAudio') : t('vocab.normalAudio')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex(0);
                    setCardFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-ink hover:text-accent transition-colors min-h-[32px] px-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('vocab.restartDeck')}</span>
                </button>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
              <div
                style={{
                  width: `${Math.min(100, Math.max(2, Math.round((((cardIndex % flashcardDeck.length) + 1) / Math.max(1, flashcardDeck.length)) * 100)))}%`,
                }}
                className="h-full rounded-full bg-accent transition-[width] duration-200 ease-out"
              />
            </div>
          </div>

          <SwipeableFlashcard
            card={activeCard}
            nextCard={
              flashcardDeck.length > 1
                ? flashcardDeck[(cardIndex + 1) % flashcardDeck.length]
                : undefined
            }
            flipped={cardFlipped}
            onToggleFlip={() => setCardFlipped((f) => !f)}
            onSwipeRight={() => handleRateCard('mastered', true)}
            onSwipeLeft={() => handleRateCard('learning', false)}
            accent={accent}
            speechRate={flashcardSlow ? 0.75 : 0.92}
          />

          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => handleRateCard('learning', false)}
              className="rounded-xl border border-rule bg-paper-2 surface-card py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-warn-ink hover:border-warn/60 transition-colors min-h-[48px]"
            >
              {t('vocab.rateAgain')}
            </button>
            <button
              type="button"
              onClick={() => handleRateCard('learning', true)}
              className="rounded-xl border border-rule bg-paper-2 surface-card py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-ink hover:border-accent/60 transition-colors min-h-[48px]"
            >
              {t('vocab.rateLearning')}
            </button>
            <button
              type="button"
              onClick={() => handleRateCard('mastered', true)}
              className="btn-meadow rounded-xl py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold min-h-[48px]"
            >
              {t('vocab.rateMastered')}
            </button>
          </div>

          <p className="hidden md:block text-center font-mono text-[11px] text-muted">
            {t('vocab.shortcutsHint')}
          </p>
        </div>
      )}

      {/* MODE 3: INTERACTIVE VOCABULARY QUIZ */}
      {subView === 'quiz' && (
        <div className="max-w-2xl mx-auto">
          {!quizQuestions ? (
            <div className="rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-ink">{t('vocab.quizConfigTitle')}</h2>
                <p className="text-sm text-muted">
                  {filteredWords.length.toLocaleString()} {t('common.words')}
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <span className="block text-xs font-semibold text-ink mb-2">
                    {t('vocab.quizFormat')}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {(
                      [
                        { id: 'mixed', label: 'Mixed' },
                        { id: 'definition', label: 'Definition' },
                        { id: 'cloze', label: 'Cloze' },
                        { id: 'listening', label: t('dash.tileListening') },
                        { id: 'typing', label: 'Spelling' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setQuizMode(m.id)}
                        className={`rounded-xl border py-2.5 px-3 text-xs font-semibold transition-colors min-h-[42px] ${
                          quizMode === m.id
                            ? 'border-accent bg-accent-soft text-accent-soft-ink'
                            : 'border-rule bg-paper text-ink-2 hover:border-accent/50'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-ink mb-2">
                    {t('vocab.sessionLength')}
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[10, 20, 30].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setQuizCount(num)}
                        className={`rounded-xl border py-2.5 px-3 text-xs font-semibold font-mono tabular-nums transition-colors min-h-[42px] ${
                          quizCount === num
                            ? 'border-accent bg-accent-soft text-accent-soft-ink'
                            : 'border-rule bg-paper text-ink-2 hover:border-accent/50'
                        }`}
                      >
                        {num} {t('common.qs')}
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
                    {t('vocab.prioritizeUnmastered')}
                  </span>
                </label>
              </div>

              <button
                type="button"
                onClick={() => handleStartQuiz(false)}
                className="btn-meadow w-full rounded-full py-3 px-6 text-sm font-bold min-h-[48px]"
              >
                {t('vocab.startNQuiz', { count: quizCount })}
              </button>
            </div>
          ) : quizFinished ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-8 text-center space-y-5"
            >
              <CelebrationBurst active />
              <p className="relative z-10 text-xs font-semibold text-muted">{t('vocab.quizComplete')}</p>
              <h2 className="relative z-10 font-display text-5xl font-bold text-ink tabular-nums">
                {Math.round((quizScore / quizQuestions.length) * 100)}%
              </h2>
              <p className="text-sm text-ink-2 tabular-nums max-w-md mx-auto">
                {quizScore} / {quizQuestions.length} {t('common.correct')}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleStartQuiz(false)}
                  className="btn-meadow rounded-full px-6 py-2.5 text-sm font-bold min-h-[44px]"
                >
                  {t('vocab.newQuizRound')}
                </button>
                <button
                  type="button"
                  onClick={() => setQuizQuestions(null)}
                  className="rounded-xl border border-rule bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/40 min-h-[44px]"
                >
                  {t('vocab.changeSettings')}
                </button>
              </div>
            </motion.div>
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
                <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between gap-4 text-xs text-muted tabular-nums">
                    <span>
                      {t('placement.questionOf', { cur: quizIdx + 1, total: quizQuestions.length })} · {levelLabel(q.wordItem.level)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuizQuestions(null)}
                      className="font-semibold text-ink hover:text-accent transition-colors"
                    >
                      {t('vocab.exitQuiz')}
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
                        <p className="text-base text-ink-2 leading-relaxed rounded-xl border border-rule bg-paper p-4">
                          {q.wordItem.definition}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => speakText(q.wordItem.word, { accent, rate: 0.88 })}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[36px]"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-accent" />
                            <span>Audio Clue</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowTypingHint((v) => !v)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink-2 hover:border-ink/40 min-h-[36px]"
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
                          className="w-full rounded-xl border border-rule bg-paper px-4 py-3 text-base font-medium text-ink placeholder:text-muted min-h-[48px]"
                        />
                        {!typedChecked && (
                          <button
                            type="submit"
                            disabled={!typedAnswer.trim()}
                            className="w-full rounded-xl border border-ink bg-ink py-2.5 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-45 min-h-[44px]"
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
                              className="inline-flex items-center gap-2 rounded-xl border border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                            >
                              <Volume2 className="w-4 h-4" />
                              <span>Play Word</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => speakText(q.wordItem.word, { accent, rate: 0.65 })}
                              className="inline-flex items-center gap-2 rounded-xl border border-rule bg-paper px-4 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[44px]"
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
                              className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors min-h-[48px] ${stateClass}`}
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
                    <div className="rounded-xl border border-rule bg-paper p-4 space-y-3">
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
                        className="btn-meadow w-full rounded-full py-3 text-sm font-bold min-h-[46px]"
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
          <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule">
              <div>
                <p className="font-mono text-xs text-muted tabular-nums">
                  {matchMatchedIds.length} / {matchPairs.length} paired · {matchMistakes} {matchMistakes === 1 ? 'miss' : 'misses'}
                  {matchBestSec !== null ? ` · Best ${String(Math.floor(matchBestSec / 60)).padStart(2, '0')}:${String(matchBestSec % 60).padStart(2, '0')}` : ''}
                </p>
                  <h2 className="font-display text-2xl font-semibold text-ink mt-0.5">
                    {t('vocab.matchTitle')}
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink hover:border-ink/40 min-h-[38px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('vocab.startMatch')}</span>
                </button>
              </div>
            </div>

            {matchCompleted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={SNAPPY_SPRING}
                className="relative overflow-hidden rounded-2xl border border-rule bg-paper p-7 text-center space-y-4"
              >
                <CelebrationBurst active />
                <p className="relative z-10 text-xs font-semibold text-accent">
                  {t('vocab.sprintCleared')}
                </p>
                <p className="relative z-10 font-display text-5xl font-semibold text-ink tabular-nums">
                  {String(Math.floor(matchSeconds / 60)).padStart(2, '0')}:
                  {String(matchSeconds % 60).padStart(2, '0')}
                </p>
                <p className="relative z-10 text-sm text-ink-2 tabular-nums">
                  +{matchPairs.length * 5} XP
                </p>
                <button
                  type="button"
                  onClick={startMatchRound}
                  className="relative z-10 btn-meadow rounded-full px-6 py-2.5 text-sm font-bold min-h-[44px]"
                >
                  {t('vocab.nextMatchRound')}
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Column: Headwords */}
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-muted">
                    {t('vocab.selectWordStep')}
                  </p>
                  {matchPairs.map((item) => {
                    const matched = matchMatchedIds.includes(item.id);
                    const selected = matchSelectedWordId === item.id;
                    const wrong = matchWrongPair?.wordId === item.id;
                    return (
                      <div
                        key={`mw-${item.id}`}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition-all min-h-[56px] ${
                          matched
                            ? 'border-accent/30 bg-accent-soft/45 opacity-55 scale-[0.98]'
                            : wrong
                              ? 'border-err bg-err-soft text-err-ink animate-shake-gentle'
                              : selected
                                ? 'border-accent bg-accent text-accent-ink shadow-sm scale-[1.01]'
                                : 'border-rule bg-paper text-ink hover:border-accent/60'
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
                              selected ? 'text-accent-ink/75' : 'text-muted'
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
                              ? 'border-accent-ink/25 text-accent-ink hover:bg-accent-ink/10'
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
                  <p className="text-xs font-semibold text-muted">
                    {t('vocab.matchDefStep')}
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
                        className={`w-full rounded-xl border px-4 py-3 text-left text-xs sm:text-sm leading-relaxed transition-all min-h-[56px] flex items-center justify-between gap-2 ${
                          matched
                            ? 'border-accent/30 bg-accent-soft/45 text-muted opacity-55 scale-[0.98]'
                            : wrong
                              ? 'border-err bg-err-soft text-err-ink animate-shake-gentle'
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

      <DeckManagerModal
        open={deckManagerOpen}
        onClose={() => setDeckManagerOpen(false)}
        store={store}
        onSelectDeckToStudy={(deckName) => {
          setCategoryFilter(deckName);
          setLevelFilter('all');
          setStatusFilter('all');
          setPage(1);
          setCardIndex(0);
          setCardFlipped(false);
        }}
      />
    </div>
  );
};
