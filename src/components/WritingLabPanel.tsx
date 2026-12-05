import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  EyeOff,
  RotateCcw,
  Search,
  Volume2,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level } from '../types';
import { WRITING_PROMPTS } from '../data/writingPrompts';
import { speakText, stopSpeaking } from '../utils/speech';
import { useI18n } from '../i18n';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnimatedNumber,
  AnimatedProgressFill,
  AudioWaveBars,
  CollapsePanel,
  EASE_OUT_EXPO,
  NATIVE_SHEET_EASE,
} from './MotionPrimitives';

interface WritingLabPanelProps {
  store: AppStore;
  level: Level;
}

const WEAK_WORDS = [
  'very',
  'really',
  'nice',
  'good',
  'thing',
  'things',
  'stuff',
  'basically',
  'actually',
  'just',
];

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasTargetTerm(text: string, term: string): boolean {
  const lower = text.toLowerCase();
  const cleanTerm = term.trim().toLowerCase();
  if (!cleanTerm) return false;
  if (cleanTerm.includes(' ')) {
    return lower.includes(cleanTerm);
  }
  const regex = new RegExp(`\\b${escapeRegex(cleanTerm)}`, 'i');
  return regex.test(lower);
}

export const WritingLabPanel: React.FC<WritingLabPanelProps> = ({ store, level }) => {
  const { data, saveWritingDraft } = store;
  const { t, levelLabel } = useI18n();

  const prompts = useMemo(
    () => WRITING_PROMPTS.filter((p) => p.level === level),
    [level]
  );

  const [selectedId, setSelectedId] = useState<string>(() => prompts[0]?.id ?? '');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [genreFilter, setGenreFilter] = useState<string>('all');
  const [showModel, setShowModel] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [speakingModel, setSpeakingModel] = useState<boolean>(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const genres = useMemo(() => {
    const set = new Set(prompts.map((p) => p.genre));
    return Array.from(set).sort();
  }, [prompts]);

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return prompts.filter((p) => {
      if (genreFilter !== 'all' && p.genre !== genreFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.genre.toLowerCase().includes(q) ||
        p.cefr.toLowerCase().includes(q)
      );
    });
  }, [prompts, searchQuery, genreFilter]);

  const completedInLevel = useMemo(
    () => prompts.filter((p) => data.writingDrafts[p.id]?.completed).length,
    [prompts, data.writingDrafts]
  );

  useEffect(() => {
    if (!prompts.some((p) => p.id === selectedId)) {
      stopSpeaking();
      setSpeakingModel(false);
      setSelectedId(prompts[0]?.id ?? '');
      setSearchQuery('');
      setGenreFilter('all');
      setShowModel(false);
      setSavedNotice(null);
    }
  }, [prompts, selectedId]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const activePrompt = prompts.find((p) => p.id === selectedId) ?? prompts[0];
  const savedDraft = activePrompt ? data.writingDrafts[activePrompt.id] : undefined;
  const draftText = savedDraft?.text ?? '';
  const isCompleted = Boolean(savedDraft?.completed);

  const analysis = useMemo(() => {
    const trimmed = draftText.trim();
    const rawWords = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = rawWords.length;

    const normalizedWords = rawWords
      .map((w) => w.toLowerCase().replace(/[^a-z']/g, ''))
      .filter(Boolean);

    const uniqueWords = new Set(normalizedWords);
    const lexicalVariety =
      normalizedWords.length > 0
        ? Math.round((uniqueWords.size / normalizedWords.length) * 100)
        : 0;

    const sentences = trimmed
      ? trimmed
          .split(/[.!?]+/)
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    const sentenceCount = sentences.length;
    const avgWordsPerSentence =
      sentenceCount > 0 ? Math.round((wordCount / sentenceCount) * 10) / 10 : 0;

    const weakCounts: { word: string; count: number }[] = [];
    for (const w of WEAK_WORDS) {
      const count = normalizedWords.filter((token) => token === w).length;
      if (count > 0) weakCounts.push({ word: w, count });
    }
    const aLotMatches = trimmed.toLowerCase().match(/\ba lot\b/g);
    if (aLotMatches && aLotMatches.length > 0) {
      weakCounts.push({ word: 'a lot', count: aLotMatches.length });
    }
    const totalWeak = weakCounts.reduce((acc, item) => acc + item.count, 0);

    const vocabMatches = activePrompt
      ? activePrompt.targetVocabulary.map((term) => ({
          term,
          used: hasTargetTerm(draftText, term),
        }))
      : [];
    const matchedVocabCount = vocabMatches.filter((v) => v.used).length;

    return {
      wordCount,
      sentenceCount,
      avgWordsPerSentence,
      lexicalVariety,
      weakCounts,
      totalWeak,
      vocabMatches,
      matchedVocabCount,
    };
  }, [draftText, activePrompt]);

  if (!activePrompt) return null;

  const minNeededToComplete = Math.max(20, Math.round(activePrompt.minWords * 0.6));
  const lengthStatus =
    analysis.wordCount === 0
      ? 'Start drafting'
      : analysis.wordCount < activePrompt.minWords
        ? `${activePrompt.minWords - analysis.wordCount} more words to target`
        : analysis.wordCount <= activePrompt.maxWords
          ? 'Within target range'
          : `${analysis.wordCount - activePrompt.maxWords} words over target`;

  const progressPct = Math.min(
    100,
    Math.round((analysis.wordCount / activePrompt.minWords) * 100)
  );

  const handleInsertExpression = (expr: string) => {
    const cleanExpr = expr.replace(/\.{3}$/, '').trim();
    const needsSpace = draftText.length > 0 && !/\s$/.test(draftText);
    const nextText = `${draftText}${needsSpace ? ' ' : ''}${cleanExpr} `;
    saveWritingDraft(activePrompt.id, nextText, false);
    setSavedNotice(null);
    requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(nextText.length, nextText.length);
      }
    });
  };

  const handleCompleteDraft = () => {
    if (analysis.wordCount < minNeededToComplete) return;
    saveWritingDraft(activePrompt.id, draftText, true);
    setSavedNotice('Draft logged as complete! +20 XP and +6 min added to today’s study record.');
  };

  const handleDownloadTxt = () => {
    if (!draftText.trim()) return;
    const header = [
      `IWLE (I Wanna Learn English) — Guided Writing Draft`,
      `Title: ${activePrompt.title}`,
      `Level: ${activePrompt.level} (${activePrompt.cefr}) · ${activePrompt.genre}`,
      `Target Length: ${activePrompt.minWords}–${activePrompt.maxWords} words`,
      `Actual Words: ${analysis.wordCount} · Sentences: ${analysis.sentenceCount} · Lexical Variety: ${analysis.lexicalVariety}%`,
      `---`,
      ``,
      draftText.trim(),
    ].join('\n');

    const blob = new Blob([header], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePrompt.id}-draft.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyDraft = async () => {
    if (!draftText.trim()) return;
    try {
      await navigator.clipboard.writeText(draftText.trim());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored gracefully in restricted iframes
    }
  };

  return (
    <div className="space-y-5">
      {/* Compact Browse & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative flex-1 sm:w-64">
            <Search
              className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('writing.searchPlaceholder')}
              aria-label={t('writing.searchPlaceholder')}
              className="w-full rounded-xl border border-rule bg-paper-2 pl-9 pr-3 py-2 text-xs text-ink placeholder:text-muted min-h-[40px]"
            />
          </div>

          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
            aria-label={t('writing.allGenres')}
            className="rounded-xl border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink min-h-[40px]"
          >
            <option value="all">{t('writing.allGenres')} ({prompts.length})</option>
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>

          {(searchQuery || genreFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setGenreFilter('all');
              }}
              className="text-xs font-semibold text-accent hover:underline px-1.5 min-h-[36px]"
            >
              {t('ref.resetFilters')}
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:block w-20 h-1.5 rounded-full bg-paper-3 overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${Math.round((completedInLevel / Math.max(1, prompts.length)) * 100)}%` }}
            />
          </div>
          <span className="font-mono text-xs text-muted tabular-nums">
            {completedInLevel}/{prompts.length} {t('common.completed')}
          </span>
        </div>
      </div>

      {/* Prompt Selector Rail */}
      {filteredPrompts.length === 0 ? (
        <div className="rounded-2xl border border-rule bg-paper-2 p-5 text-center space-y-2">
          <p className="text-xs font-semibold text-ink">{t('ref.noMatches')}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setGenreFilter('all');
            }}
            className="text-xs font-bold text-accent hover:underline"
          >
            {t('ref.resetFilters')}
          </button>
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
          {filteredPrompts.map((prompt, idx) => {
            const active = prompt.id === activePrompt.id;
            const draft = data.writingDrafts[prompt.id];
            return (
              <button
                key={prompt.id}
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setSpeakingModel(false);
                  setSelectedId(prompt.id);
                  setShowModel(false);
                  setSavedNotice(null);
                }}
                className={`shrink-0 w-[238px] sm:w-[252px] snap-start rounded-2xl border p-4 text-left transition-[border-color,background-color,transform] duration-150 surface-interactive ${
                  active
                    ? 'border-accent bg-accent-soft/45'
                    : 'border-rule bg-paper-2 hover:border-accent/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-muted tabular-nums">
                  <span className="truncate">
                    {String(idx + 1).padStart(2, '0')} · {prompt.cefr} · {prompt.genre}
                  </span>
                  {draft?.completed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-ok shrink-0" />
                  ) : draft?.wordCount ? (
                    <span className="tabular-nums shrink-0">{draft.wordCount}w</span>
                  ) : null}
                </div>
                <p
                  className={`text-sm font-bold mt-1.5 line-clamp-2 leading-snug ${
                    active ? 'text-accent-soft-ink' : 'text-ink'
                  }`}
                >
                  {prompt.title}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Writing Studio Grid */}
      <motion.div
        key={activePrompt.id}
        initial={{ opacity: 0.01, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease: NATIVE_SHEET_EASE }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Writing Desk */}
        <div className="lg:col-span-8 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-rule">
            <div className="space-y-1">
              <p className="font-mono text-xs text-muted">
                {levelLabel(activePrompt.level)} ({activePrompt.cefr}) · {activePrompt.genre} ·{' '}
                {t('writing.targetLength', { min: activePrompt.minWords, max: activePrompt.maxWords })}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">{activePrompt.title}</h2>
            </div>
            {isCompleted && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                <CheckCircle2 className="w-4 h-4" />
                <span>{t('common.completed')}</span>
              </span>
            )}
          </div>

          <div className="rounded-xl border border-rule/80 bg-paper/80 p-4">
            <p className="text-sm sm:text-[15px] text-ink leading-relaxed">
              {activePrompt.scenario}
            </p>
          </div>

          {/* Clickable Useful Expressions */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted">
              {t('writing.usefulExpressions')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {activePrompt.usefulExpressions.map((expr) => (
                <button
                  key={expr}
                  type="button"
                  onClick={() => handleInsertExpression(expr)}
                  className="rounded-lg border border-rule bg-paper px-2.5 py-1.5 text-xs font-medium text-ink-2 hover:border-ink/50 hover:text-ink transition-colors"
                >
                  + {expr}
                </button>
              ))}
            </div>
          </div>

          {/* Local Auto-Saving Editor */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs text-muted">
              <label htmlFor="guided-writing-draft" className="font-semibold text-ink">
                {t('writing.yourDraft')}
              </label>
              <span>{t('writing.autoSaved')}</span>
            </div>
            <textarea
              ref={textareaRef}
              id="guided-writing-draft"
              rows={9}
              value={draftText}
              onChange={(e) => {
                saveWritingDraft(activePrompt.id, e.target.value, false);
                if (savedNotice) setSavedNotice(null);
              }}
              placeholder={t('writing.placeholder')}
              className="w-full rounded-xl border border-rule bg-paper p-4 text-sm sm:text-base text-ink leading-relaxed placeholder:text-muted focus:border-accent transition-colors"
            />
          </div>

          {/* Target Vocabulary Checklist (Tap any unused term to insert) */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-ink">{t('writing.targetVocab')}</span>
                <span className="text-[11px] text-muted hidden sm:inline">
                  · {t('writing.tapToInsert')}
                </span>
              </div>
              <span className="font-mono text-muted tabular-nums">
                {analysis.matchedVocabCount} / {analysis.vocabMatches.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {analysis.vocabMatches.map((item) => (
                <button
                  key={item.term}
                  type="button"
                  onClick={() => handleInsertExpression(item.term)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors min-h-[34px] ${
                    item.used
                      ? 'border-accent/40 bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper text-ink-2 hover:border-accent/50 hover:text-ink'
                  }`}
                >
                  {item.used ? <Check className="w-3 h-3" aria-hidden="true" /> : <span className="text-muted">+</span>}
                  <span>{item.term}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {savedNotice && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="rounded-xl border border-accent bg-accent-soft/65 px-4 py-3 text-xs sm:text-sm font-semibold text-accent-soft-ink"
              >
                {savedNotice}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-rule">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  saveWritingDraft(activePrompt.id, '', false);
                  setSavedNotice(null);
                }}
                disabled={!draftText}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-muted hover:text-ink hover:border-ink/40 disabled:opacity-45 min-h-[40px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('writing.clearDraft')}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyDraft}
                disabled={!draftText.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink hover:border-ink/40 disabled:opacity-45 min-h-[40px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-ok" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t('writing.copied') : t('writing.copyDraft')}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadTxt}
                disabled={!draftText.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink hover:border-ink/40 disabled:opacity-45 min-h-[40px]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('writing.downloadTxt')}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowModel((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink hover:border-ink/40 min-h-[40px]"
              >
                {showModel ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showModel ? t('writing.hideModel') : t('writing.showModel')}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleCompleteDraft}
              disabled={analysis.wordCount < minNeededToComplete}
              className="btn-meadow rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold min-h-[42px]"
            >
              {t('writing.completeDraft')} (+20 XP)
            </button>
          </div>

          {analysis.wordCount < minNeededToComplete && (
            <p className="text-[11px] text-muted text-right tabular-nums">
              ≥ {minNeededToComplete} {t('common.words')}
            </p>
          )}

          {/* Collapsible Model Response */}
          <CollapsePanel open={showModel}>
            <div className="rounded-xl border border-rule bg-paper p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-accent font-mono">
                  {activePrompt.cefr} · {activePrompt.genre}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (speakingModel) {
                      stopSpeaking();
                      setSpeakingModel(false);
                    } else {
                      setSpeakingModel(true);
                      speakText(activePrompt.modelResponse, {
                        rate: 0.92,
                        onEnd: () => setSpeakingModel(false),
                        onError: () => setSpeakingModel(false),
                      });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4 min-h-[36px]"
                >
                  {speakingModel ? (
                    <AudioWaveBars active className="text-accent" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-accent" />
                  )}
                  <span>{t('reading.readAloud')}</span>
                </button>
              </div>
              <p className="text-sm sm:text-[15px] text-ink-2 leading-[1.8] whitespace-pre-line max-w-prose">
                {activePrompt.modelResponse}
              </p>
            </div>
          </CollapsePanel>
        </div>

        {/* Right: Real-Time Offline Writing Analyzer */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="text-base font-bold text-ink">{t('writing.analyzerTitle')}</h3>
            <p className="text-xs text-muted mt-0.5">
              {t('writing.analyzerSub')}
            </p>
          </div>

          {/* Word Count Progress */}
          <div className="space-y-2 pb-4 border-b border-rule">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs text-muted">{t('writing.wordCount')}</span>
              <span className="font-mono text-xs text-ink-2 tabular-nums">
                {t('writing.targetLength', { min: activePrompt.minWords, max: activePrompt.maxWords })}
              </span>
            </div>
            <p className="font-display text-3xl font-bold text-ink tabular-nums">
              <AnimatedNumber value={analysis.wordCount} />
              <span className="text-sm font-normal text-muted ml-1.5">{t('common.words')}</span>
            </p>
            <div className="h-2 w-full rounded-full bg-paper-3 overflow-hidden">
              <AnimatedProgressFill
                percent={progressPct}
                sheen={
                  analysis.wordCount >= activePrompt.minWords &&
                  analysis.wordCount <= activePrompt.maxWords
                }
                className={`h-full rounded-full ${
                  analysis.wordCount >= activePrompt.minWords &&
                  analysis.wordCount <= activePrompt.maxWords
                    ? 'bg-accent'
                    : analysis.wordCount > activePrompt.maxWords
                      ? 'bg-warn'
                      : 'bg-ink/75'
                }`}
              />
            </div>
            <p className="text-xs text-muted tabular-nums">{lengthStatus}</p>
          </div>

          {/* Structural Metrics — Crisp 2×2 Hairline Data Grid */}
          <div className="pb-4 border-b border-rule">
            <div className="grid grid-cols-2 gap-px rounded-xl border border-rule/80 bg-rule-2 overflow-hidden">
              <div className="bg-paper/90 p-3">
                <p className="text-[11px] text-muted">{t('writing.sentences')}</p>
                <p className="font-mono text-lg font-bold text-ink tabular-nums mt-0.5">
                  {analysis.sentenceCount}
                </p>
              </div>
              <div className="bg-paper/90 p-3">
                <p className="text-[11px] text-muted">{t('writing.avgWords')}</p>
                <p className="font-mono text-lg font-bold text-ink tabular-nums mt-0.5">
                  {analysis.avgWordsPerSentence}
                </p>
              </div>
              <div className="bg-paper/90 p-3">
                <p className="text-[11px] text-muted">{t('writing.lexicalVariety')}</p>
                <p className="font-mono text-lg font-bold text-accent tabular-nums mt-0.5">
                  {analysis.lexicalVariety}%
                </p>
              </div>
              <div className="bg-paper/90 p-3">
                <p className="text-[11px] text-muted">{t('writing.weakFillers')}</p>
                <p
                  className={`font-mono text-lg font-bold tabular-nums mt-0.5 ${
                    analysis.totalWeak > 3 ? 'text-warn' : 'text-ink'
                  }`}
                >
                  {analysis.totalWeak}
                </p>
              </div>
            </div>
          </div>

          {/* Weak Word / Style Suggestions */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-ink">{t('writing.styleNotes')}</p>
            {analysis.weakCounts.length > 0 ? (
              <div className="rounded-xl border border-rule/80 bg-paper/80 p-3.5 space-y-2">
                <p className="text-xs text-ink-2">
                  Consider replacing generic fillers with sharper vocabulary:
                </p>
                <p className="font-mono text-xs text-warn-ink leading-relaxed tabular-nums">
                  {analysis.weakCounts.map((item, idx) => (
                    <React.Fragment key={item.word}>
                      {idx > 0 && <span className="text-muted mx-1.5">·</span>}
                      <span>“{item.word}” ×{item.count}</span>
                    </React.Fragment>
                  ))}
                </p>
              </div>
            ) : (
              <p className="text-xs text-muted leading-relaxed">
                No repetitive filler words detected so far. Keep combining concise topic sentences with concrete details.
              </p>
            )}

            {analysis.avgWordsPerSentence > 26 && (
              <p className="text-xs text-warn-ink bg-paper border border-rule rounded-xl p-3">
                Your sentences average {analysis.avgWordsPerSentence} words. Try splitting one long clause for crisp readability.
              </p>
            )}
          </div>
        </aside>
      </motion.div>
    </div>
  );
};
