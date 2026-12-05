import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls, useMotionValue, useTransform } from 'motion/react';
import {
  SHEET_SPRING,
  useIsMobile,
  useScrollLock,
} from './MotionPrimitives';
import {
  Bell,
  BookText,
  Check,
  Cpu,
  Download,
  FileSpreadsheet,
  Globe,
  HardDrive,
  Loader2,
  Moon,
  RotateCcw,
  Sparkles,
  Square,
  Sun,
  Trash2,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { getLanguageNativeName, SUPPORTED_LANGUAGES, useI18n } from '../i18n';
import type { AppStore } from '../hooks/useAppStore';
import { ALL_VOCABULARY } from '../data/vocabulary';
import { ALL_GRAMMAR_LESSONS } from '../data/grammar';
import { WRITING_PROMPTS } from '../data/writingPrompts';
import { DIALOGUE_SCENARIOS } from '../data/dialogues';
import {
  getAvailableEnglishVoices,
  speakText,
  stopSpeaking,
  subscribeVoicesChanged,
} from '../utils/speech';
import {
  clearAllNeuralVoices,
  downloadNeuralVoice,
  getStoredNeuralVoices,
  isNeuralTtsSupported,
  removeNeuralVoice,
  type DownloadProgressInfo,
} from '../utils/neuralTts';
import { getNeuralVoiceModel, NEURAL_VOICE_MODELS } from '../data/ttsModels';
import { PWAInstallButton } from './PWAInstallButton';
import { COLOR_PALETTES, UI_STYLES } from '../data/palettes';
import { IwleMascot, UiStylePreview } from './IwleIllustrations';

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  store: AppStore;
}

const WEEKDAY_IDS = [1, 2, 3, 4, 5, 6, 0];

const DAILY_GOALS = [30, 60, 100, 150];

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({ open, onClose, store }) => {
  const { preference, detectedLang, setLanguage, t, weekdayLabel } = useI18n();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const downloadAbortRef = useRef<AbortController | null>(null);
  const [notifFeedback, setNotifFeedback] = useState<string | null>(null);
  const [backupFeedback, setBackupFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Voice & Neural TTS state
  const [storedNeuralIds, setStoredNeuralIds] = useState<string[]>([]);
  const [loadingStored, setLoadingStored] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<DownloadProgressInfo | null>(null);
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [isTestingActive, setIsTestingActive] = useState(false);
  const [neuralAccentFilter, setNeuralAccentFilter] = useState<'all' | 'en-US' | 'en-GB'>('all');
  const [ttsFeedback, setTtsFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [browserVoices, setBrowserVoices] = useState<SpeechSynthesisVoice[]>(() =>
    getAvailableEnglishVoices()
  );

  const isMobile = useIsMobile();
  const dragControls = useDragControls();
  const sheetDragY = useMotionValue<number | string>(0);
  const scrimDragOpacity = useTransform(sheetDragY, (latest) => {
    if (typeof latest !== 'number' || !Number.isFinite(latest)) return 1;
    const clamped = Math.max(0, Math.min(320, latest));
    return 1 - (clamped / 320) * 0.85;
  });
  const [deferredReady, setDeferredReady] = useState(false);
  useScrollLock(open);

  useEffect(() => {
    if (!open) {
      setDeferredReady(false);
      sheetDragY.set(0);
      return;
    }
    sheetDragY.set(0);
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setDeferredReady(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [open, sheetDragY]);

  const neuralSupported = isNeuralTtsSupported();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    const unsub = subscribeVoicesChanged(() => {
      if (active) setBrowserVoices(getAvailableEnglishVoices());
    });

    // Defer heavier browser voice / IndexedDB checks until after the opening slide finishes (keeps 60fps)
    const timer = window.setTimeout(() => {
      if (!active) return;
      setBrowserVoices(getAvailableEnglishVoices());
      if (neuralSupported) {
        setLoadingStored(true);
        void getStoredNeuralVoices().then((ids) => {
          if (active) {
            setStoredNeuralIds(ids);
            setLoadingStored(false);
          }
        });
      }
    }, 220);

    return () => {
      active = false;
      window.clearTimeout(timer);
      unsub();
    };
  }, [open, neuralSupported]);

  useEffect(() => {
    if (!open) {
      setPreviewingId(null);
      setIsTestingActive(false);
    }
  }, [open]);

  const {
    data,
    setTheme,
    setPalette,
    setUiStyle,
    updateAudioPrefs,
    updateReminder,
    exportBackupJson,
    importBackupJson,
    resetAllProgress,
  } = store;

  const notifSupported = typeof window !== 'undefined' && 'Notification' in window;
  const notifPermission = notifSupported ? Notification.permission : 'unsupported';

  const handleToggleDay = (dayId: number) => {
    const exists = data.reminder.days.includes(dayId);
    const nextDays = exists
      ? data.reminder.days.filter((d) => d !== dayId)
      : [...data.reminder.days, dayId];
    if (nextDays.length === 0) return;
    updateReminder({ days: nextDays });
  };

  const handleEnableReminders = async (nextEnabled: boolean) => {
    setNotifFeedback(null);
    if (nextEnabled && notifSupported && Notification.permission === 'default') {
      try {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          setNotifFeedback('Browser notifications enabled. Reminders will also appear in-app.');
        } else {
          setNotifFeedback('Browser notifications declined — in-app daily reminders will still work.');
        }
      } catch {
        setNotifFeedback('In-app reminders enabled for this browser.');
      }
    }
    updateReminder({ enabled: nextEnabled });
  };

  const handleSendTestNotification = async () => {
    setNotifFeedback(null);
    if (!notifSupported) {
      setNotifFeedback('Browser Notification API is not supported here; in-app reminders will appear instead.');
      return;
    }

    let perm = Notification.permission;
    if (perm === 'default') {
      try {
        perm = await Notification.requestPermission();
      } catch {
        perm = 'denied';
      }
    }

    if (perm === 'granted') {
      try {
        new Notification('IWLE — Daily Reminder', {
          body: `Your daily study reminder is active for ${data.reminder.time}. Ready for 10 minutes of English?`,
          icon: '/pwa-192x192.png',
        });
        setNotifFeedback('Test notification sent.');
      } catch {
        setNotifFeedback('Permission granted! Notifications are blocked inside embedded frames, but work cleanly in standalone mode.');
      }
    } else {
      setNotifFeedback('Notification permission is blocked in browser settings. In-app reminders remain active.');
    }
  };

  const handleDownloadBackup = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `iwle-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setBackupFeedback({ type: 'ok', text: t('settings.backupDownloaded') });
  };

  const handleDownloadVocabCsv = () => {
    const combined = [...data.customVocab, ...ALL_VOCABULARY];
    const selected = combined.filter((w) => {
      const p = data.vocabProgress[w.id];
      return w.id.startsWith('custom-v-') || p?.bookmarked || p?.status === 'learning' || p?.status === 'mastered';
    });
    const list = selected.length > 0 ? selected : combined.slice(0, 100);
    const esc = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = [
      ['Word', 'IPA', 'PartOfSpeech', 'Level', 'Definition', 'Example', 'Status'].join(','),
      ...list.map((w) =>
        [
          esc(w.word),
          esc(w.ipa),
          esc(w.pos),
          esc(w.level),
          esc(w.definition),
          esc(w.example),
          esc(data.vocabProgress[w.id]?.status ?? 'custom'),
        ].join(',')
      ),
    ];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `iwle-vocab-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    setBackupFeedback({
      type: 'ok',
      text: `Exported ${list.length} vocabulary cards to CSV (Anki / Spreadsheet compatible).`,
    });
  };

  const handleDownloadStudyNotebook = () => {
    const today = new Date().toISOString().slice(0, 10);
    const lines: string[] = [
      `# IWLE (I Wanna Learn English) — Personal Study Notebook`,
      `Exported: ${today}`,
      ``,
    ];

    const grammarNotesEntries = ALL_GRAMMAR_LESSONS.filter((l) =>
      Boolean(data.grammarNotes[l.id]?.trim())
    );
    lines.push(`## Personal Grammar Notes (${grammarNotesEntries.length})`);
    if (grammarNotesEntries.length === 0) {
      lines.push(`_No grammar notes saved yet._`);
    } else {
      for (const lesson of grammarNotesEntries) {
        lines.push(`### Unit ${String(lesson.order).padStart(2, '0')}: ${lesson.title} (${lesson.cefr})`);
        lines.push(`> Pattern: \`${lesson.formula}\``);
        lines.push(``);
        lines.push(data.grammarNotes[lesson.id].trim());
        lines.push(``);
      }
    }

    const drafts = WRITING_PROMPTS.filter((p) => Boolean(data.writingDrafts[p.id]?.text.trim()));
    lines.push(``, `## Guided Writing Drafts (${drafts.length})`);
    if (drafts.length === 0) {
      lines.push(`_No writing drafts saved yet._`);
    } else {
      for (const prompt of drafts) {
        const draft = data.writingDrafts[prompt.id];
        lines.push(
          `### ${prompt.title} (${prompt.cefr} · ${prompt.genre} · ${draft.wordCount} words${draft.completed ? ' · Completed' : ''})`
        );
        lines.push(``);
        lines.push(draft.text.trim());
        lines.push(``);
      }
    }

    const combinedVocab = [...data.customVocab, ...ALL_VOCABULARY];
    const savedWords = combinedVocab.filter(
      (w) => w.id.startsWith('custom-v-') || data.vocabProgress[w.id]?.bookmarked
    );
    lines.push(``, `## Bookmarked & Personal Vocabulary (${savedWords.length})`);
    if (savedWords.length === 0) {
      lines.push(`_No bookmarked or personal vocabulary yet._`);
    } else {
      for (const w of savedWords) {
        lines.push(`- **${w.word}** ${w.ipa} _(${w.pos}, ${w.level})_: ${w.definition} — _"${w.example}"_`);
      }
    }

    const completedDialogues = DIALOGUE_SCENARIOS.filter((d) =>
      data.completedDialogues.includes(d.id)
    );
    lines.push(``, `## Completed Real-Life Dialogues (${completedDialogues.length})`);
    if (completedDialogues.length === 0) {
      lines.push(`_No roleplay dialogues completed yet._`);
    } else {
      for (const dlg of completedDialogues) {
        lines.push(`- **${dlg.title}** (${dlg.cefr} · ${dlg.setting})`);
      }
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `iwle-study-notebook-${today}.md`;
    link.click();
    URL.revokeObjectURL(url);
    setBackupFeedback({
      type: 'ok',
      text: `Exported Study Notebook (${grammarNotesEntries.length} notes, ${drafts.length} drafts, ${savedWords.length} saved words, ${completedDialogues.length} dialogues).`,
    });
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importBackupJson(String(reader.result ?? ''));
      if (result.ok) {
        setBackupFeedback({ type: 'ok', text: t('settings.backupRestored') });
      } else {
        setBackupFeedback({ type: 'err', text: result.error ?? 'Import failed.' });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="settings-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed inset-0 z-50 overflow-hidden flex items-end sm:items-stretch sm:justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Preferences"
        >
          <motion.div
            className="fixed inset-0 bg-scrim"
            style={isMobile ? { opacity: scrimDragOpacity } : undefined}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            key={isMobile ? 'settings-sheet-mobile' : 'settings-drawer-desktop'}
            initial={isMobile ? { y: '100%' } : { x: '100%' }}
            animate={isMobile ? { y: 0 } : { x: 0 }}
            exit={isMobile ? { y: '100%' } : { x: '100%' }}
            transition={SHEET_SPRING}
            drag={isMobile ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.45 }}
            onDragEnd={(_, info) => {
              if (isMobile && (info.offset.y > 90 || info.velocity.y > 380)) {
                onClose();
              }
            }}
            style={isMobile ? { y: sheetDragY, willChange: 'transform' } : { willChange: 'transform' }}
            className="relative z-10 w-full max-w-full sm:max-w-md max-h-[88vh] sm:max-h-full sm:h-full overflow-y-auto overflow-x-hidden overscroll-contain bg-paper rounded-t-[28px] sm:rounded-none border-t sm:border-t-0 sm:border-l border-rule surface-float flex flex-col pb-safe"
          >
        <div
          onPointerDown={(e) => {
            if (isMobile) dragControls.start(e);
          }}
          className="sm:hidden pt-3 pb-1.5 flex justify-center shrink-0 cursor-grab active:cursor-grabbing touch-none"
          aria-hidden="true"
        >
          <span className="w-10 h-1.5 rounded-full bg-rule" />
        </div>
        <div
          onPointerDown={(e) => {
            if (isMobile) dragControls.start(e);
          }}
          className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-rule/80 bg-paper/92 backdrop-blur-md touch-none sm:touch-auto"
        >
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-xl font-bold text-ink truncate">{t('settings.title')}</h2>
            <p className="text-xs text-muted mt-0.5 truncate">
              {t('settings.subtitle')}
            </p>
          </div>
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onClose}
            aria-label={t('settings.closeAria')}
            className="min-h-[40px] min-w-[40px] shrink-0 flex items-center justify-center rounded-xl text-muted hover:bg-paper-2 hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-8 flex-1 min-w-0">
          {/* Interface Language (Auto browser detection + TR / EN / RU) */}
          <section className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-ink inline-flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>{t('settings.languageTitle')}</span>
                </h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  {t('settings.languageDesc')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLanguage('auto')}
                aria-pressed={preference === 'auto'}
                className={`col-span-2 rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 text-left transition-colors min-h-[46px] ${
                  preference === 'auto'
                    ? 'border-accent bg-accent-soft/75 ring-1 ring-accent text-accent-soft-ink'
                    : 'border-rule bg-paper-2 text-ink hover:border-accent/55'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold">{t('nav.languageAuto')}</p>
                  <p className="text-[11px] text-muted mt-0.5">
                    {t('nav.languageDetected', { lang: getLanguageNativeName(detectedLang) })}
                  </p>
                </div>
                {preference === 'auto' && (
                  <span className="w-5 h-5 rounded-full bg-accent text-accent-ink flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[2.8]" aria-hidden="true" />
                  </span>
                )}
              </button>

              {SUPPORTED_LANGUAGES.map((item) => {
                const active = preference === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLanguage(item.id)}
                    aria-pressed={active}
                    className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 text-xs font-bold transition-colors min-h-[44px] ${
                      active
                        ? 'border-accent bg-accent-soft/75 ring-1 ring-accent text-accent-soft-ink'
                        : 'border-rule bg-paper-2 text-ink hover:border-accent/55'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[10px] text-muted">{item.code}</span>
                      <span className="truncate">{item.nativeLabel}</span>
                    </span>
                    {active && <Check className="w-3.5 h-3.5 text-accent shrink-0" />}
                  </button>
                );
              })}
            </div>
          </section>

          <hr className="border-rule" />

          {/* Appearance & Companion World */}
          <section className="space-y-4">
            <h3 className="text-sm font-bold text-ink">{t('settings.appearance')}</h3>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl border border-rule/75 bg-paper-3/65">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs sm:text-sm font-semibold transition-colors min-h-[40px] ${
                  data.theme === 'light'
                    ? 'bg-paper-2 text-ink border border-rule/85 shadow-xs'
                    : 'text-muted hover:text-ink border border-transparent'
                }`}
              >
                <Sun className={`w-4 h-4 ${data.theme === 'light' ? 'text-accent' : ''}`} aria-hidden="true" />
                <span>{t('common.light')}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs sm:text-sm font-semibold transition-colors min-h-[40px] ${
                  data.theme === 'dark'
                    ? 'bg-paper-2 text-ink border border-rule/85 shadow-xs'
                    : 'text-muted hover:text-ink border border-transparent'
                }`}
              >
                <Moon className={`w-4 h-4 ${data.theme === 'dark' ? 'text-accent' : ''}`} aria-hidden="true" />
                <span>{t('common.dark')}</span>
              </button>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-ink">{t('settings.uiStyle')}</span>
                <span className="text-[11px] text-muted">{t('settings.uiStyleHint')}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {UI_STYLES.map((st) => {
                  const active = (data.uiStyle ?? 'default') === st.id;
                  const isDefault = st.id === 'default';
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setUiStyle(st.id)}
                      aria-pressed={active}
                      className={`w-full rounded-2xl border p-2.5 text-left transition-colors ${
                        isDefault
                          ? 'col-span-2 flex items-center gap-3 min-h-[68px]'
                          : 'flex flex-col items-start gap-1.5 min-h-[92px]'
                      } ${
                        active
                          ? 'border-accent bg-accent-soft/75 ring-1 ring-accent'
                          : 'border-rule bg-paper-2 hover:border-accent/55'
                      }`}
                    >
                      <UiStylePreview
                        styleId={st.id}
                        className={isDefault ? 'w-20 h-11 shrink-0' : 'w-full h-10'}
                      />
                      <div className={isDefault ? 'min-w-0 flex-1' : 'w-full space-y-1'}>
                        <div className="w-full flex items-center justify-between gap-1.5 px-0.5">
                          <span className="text-xs font-bold text-ink truncate">{st.name}</span>
                          {active ? (
                            <span className="w-4 h-4 rounded-full bg-accent text-accent-ink flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono text-muted truncate">{st.tagline}</span>
                          )}
                        </div>
                        <p className="text-[10px] text-muted leading-snug px-0.5 line-clamp-2">
                          {st.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-ink">{t('settings.colorTheme')}</span>
                <span className="text-[11px] text-muted">{t('settings.colorThemeHint')}</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {COLOR_PALETTES.map((pal) => {
                  const active = data.palette === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => setPalette(pal.id)}
                      aria-pressed={active}
                      className={`w-full rounded-2xl border p-2.5 pr-3.5 flex items-center gap-3 text-left transition-colors min-h-[60px] ${
                        active
                          ? 'border-accent bg-accent-soft/75 ring-1 ring-accent'
                          : 'border-rule bg-paper-2 hover:border-accent/55'
                      }`}
                    >
                      <span className="w-12 h-11 rounded-xl bg-paper border border-rule-2 flex items-center justify-center shrink-0">
                        <IwleMascot palette={pal.id} mood={active ? 'cheer' : 'peek'} className="w-11 h-10" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-ink/20"
                            style={{ backgroundColor: pal.swatch }}
                            aria-hidden="true"
                          />
                          <span className="text-sm font-bold text-ink truncate">
                            {pal.name}
                          </span>
                          <span className="text-xs text-muted truncate">
                            · {pal.companion}
                          </span>
                        </div>
                        <p className="text-[11px] text-muted truncate mt-0.5">
                          {pal.species} — {pal.description}
                        </p>
                      </div>
                      {active && (
                        <span className="w-6 h-6 rounded-full bg-accent text-accent-ink flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[2.8]" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <hr className="border-rule" />

          {deferredReady && (
          <>
          {/* Voice & Natural TTS Studio */}
          {(() => {
            const activeEngine = data.audioPrefs.engine ?? 'browser';
            const activeNeuralId = data.audioPrefs.neuralVoiceId ?? 'en_US-lessac-medium';
            const activeNeuralModel = getNeuralVoiceModel(activeNeuralId);
            const activeNeuralDownloaded = storedNeuralIds.includes(activeNeuralId);
            const storedApproxMb = storedNeuralIds.reduce(
              (sum, id) => sum + (NEURAL_VOICE_MODELS.find((m) => m.id === id)?.approxMb ?? 60),
              0
            );
            const filteredNeuralModels =
              neuralAccentFilter === 'all'
                ? NEURAL_VOICE_MODELS
                : NEURAL_VOICE_MODELS.filter((m) => m.accent === neuralAccentFilter);

            const formatMb = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

            const handleSwitchEngine = (nextEngine: 'browser' | 'neural') => {
              setTtsFeedback(null);
              if (nextEngine === 'neural') {
                if (!neuralSupported) {
                  setTtsFeedback({
                    type: 'err',
                    text: 'Offline Neural TTS requires WebAssembly and private browser storage (OPFS), which is unavailable here.',
                  });
                  return;
                }
                if (storedNeuralIds.length > 0 && !storedNeuralIds.includes(activeNeuralId)) {
                  const firstStored = getNeuralVoiceModel(storedNeuralIds[0]);
                  updateAudioPrefs({
                    engine: 'neural',
                    neuralVoiceId: firstStored.id,
                    accent: firstStored.accent,
                  });
                  return;
                }
              }
              updateAudioPrefs({ engine: nextEngine });
            };

            const handleDownloadModel = async (voiceId: string) => {
              if (downloadingId) return;
              const model = getNeuralVoiceModel(voiceId);
              const controller = new AbortController();
              downloadAbortRef.current = controller;
              setDownloadingId(voiceId);
              setDownloadProgress({ voiceId, percent: 1, loadedBytes: 0, totalBytes: 0 });
              setTtsFeedback(null);

              try {
                await downloadNeuralVoice(
                  voiceId,
                  (info) => setDownloadProgress(info),
                  controller.signal
                );
                const updated = await getStoredNeuralVoices();
                setStoredNeuralIds(updated);
                updateAudioPrefs({
                  engine: 'neural',
                  neuralVoiceId: model.id,
                  accent: model.accent,
                });
                setTtsFeedback({
                  type: 'ok',
                  text: `${model.name} (${model.accentLabel}) downloaded & activated for offline narration.`,
                });
              } catch (err) {
                if ((err as Error)?.name === 'AbortError') {
                  setTtsFeedback({ type: 'ok', text: `Canceled ${model.name} download.` });
                } else {
                  setTtsFeedback({
                    type: 'err',
                    text:
                      err instanceof Error
                        ? err.message
                        : 'Could not download voice model. Check your internet connection.',
                  });
                }
              } finally {
                downloadAbortRef.current = null;
                setDownloadingId(null);
                setDownloadProgress(null);
              }
            };

            const handleCancelDownload = () => {
              downloadAbortRef.current?.abort();
            };

            const handleRemoveModel = async (voiceId: string) => {
              const model = getNeuralVoiceModel(voiceId);
              stopSpeaking();
              setPreviewingId(null);
              await removeNeuralVoice(voiceId);
              const remaining = await getStoredNeuralVoices();
              setStoredNeuralIds(remaining);

              if (activeEngine === 'neural' && activeNeuralId === voiceId) {
                if (remaining.length > 0) {
                  const next = getNeuralVoiceModel(remaining[0]);
                  updateAudioPrefs({
                    engine: 'neural',
                    neuralVoiceId: next.id,
                    accent: next.accent,
                  });
                } else {
                  updateAudioPrefs({ engine: 'browser' });
                }
              }
              setTtsFeedback({
                type: 'ok',
                text: `Removed ${model.name} from device storage.`,
              });
            };

            const handleClearAllModels = async () => {
              stopSpeaking();
              setPreviewingId(null);
              await clearAllNeuralVoices();
              setStoredNeuralIds([]);
              if (activeEngine === 'neural') {
                updateAudioPrefs({ engine: 'browser' });
              }
              setTtsFeedback({
                type: 'ok',
                text: 'Cleared all offline neural voice models from this browser.',
              });
            };

            const handleTestActiveVoice = () => {
              if (isTestingActive) {
                stopSpeaking();
                setIsTestingActive(false);
                return;
              }
              setPreviewingId(null);
              setIsTestingActive(true);
              const sample =
                activeEngine === 'neural' && activeNeuralDownloaded
                  ? `Hello! I am ${activeNeuralModel.name}. Good habits compound quietly every single day.`
                  : 'Good habits compound quietly every single day.';

              speakText(sample, {
                engine: activeEngine,
                neuralVoiceId: activeNeuralId,
                accent: data.audioPrefs.accent,
                rate: data.audioPrefs.rate,
                browserVoiceName: data.audioPrefs.browserVoiceName,
                onEnd: () => setIsTestingActive(false),
                onError: () => setIsTestingActive(false),
              });
            };

            const handlePreviewNeuralModel = (voiceId: string) => {
              if (previewingId === voiceId) {
                stopSpeaking();
                setPreviewingId(null);
                return;
              }
              const model = getNeuralVoiceModel(voiceId);
              setIsTestingActive(false);
              setPreviewingId(voiceId);
              speakText(
                `Hi, I'm ${model.name}. Let's practice natural English pronunciation together.`,
                {
                  engine: 'neural',
                  neuralVoiceId: voiceId,
                  accent: model.accent,
                  rate: data.audioPrefs.rate,
                  onEnd: () => setPreviewingId((cur) => (cur === voiceId ? null : cur)),
                  onError: () => setPreviewingId((cur) => (cur === voiceId ? null : cur)),
                }
              );
            };

            return (
              <section className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-ink">{t('settings.voiceTitle')}</h3>
                    <p className="mt-0.5 text-xs text-muted leading-relaxed">
                      {activeEngine === 'neural' && activeNeuralDownloaded
                        ? t('settings.voiceActiveNeural', {
                            name: activeNeuralModel.name,
                            accent: activeNeuralModel.accentLabel,
                          })
                        : activeEngine === 'neural'
                          ? t('settings.voiceNeuralNeedDownload')
                          : data.audioPrefs.browserVoiceName
                            ? t('settings.voiceActiveBrowser', {
                                name: data.audioPrefs.browserVoiceName,
                              })
                            : t('settings.voiceActiveAuto', {
                                accent: data.audioPrefs.accent === 'en-GB' ? 'UK' : 'US',
                              })}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleTestActiveVoice}
                    className="inline-flex items-center gap-1.5 rounded-[10px] border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[36px] shrink-0"
                  >
                    {isTestingActive ? (
                      <>
                        <Square className="w-3 h-3 text-accent fill-current" aria-hidden="true" />
                        <span>{t('common.stop')}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        <span>{t('settings.test')}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Engine Switcher */}
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl border border-rule bg-paper-2">
                  <button
                    type="button"
                    onClick={() => handleSwitchEngine('browser')}
                    aria-pressed={activeEngine === 'browser'}
                    className={`flex flex-col items-center justify-center rounded-[9px] py-2 px-2 transition-colors min-h-[52px] ${
                      activeEngine === 'browser'
                        ? 'bg-ink text-paper'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                      <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('settings.deviceVoice')}</span>
                    </span>
                    <span
                      className={`text-[10px] mt-0.5 ${
                        activeEngine === 'browser' ? 'text-paper/75' : 'text-muted'
                      }`}
                    >
                      {t('settings.deviceVoiceSub')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchEngine('neural')}
                    aria-pressed={activeEngine === 'neural'}
                    disabled={!neuralSupported}
                    className={`flex flex-col items-center justify-center rounded-[9px] py-2 px-2 transition-colors min-h-[52px] disabled:opacity-50 ${
                      activeEngine === 'neural'
                        ? 'bg-ink text-paper'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('settings.neuralTts')}</span>
                    </span>
                    <span
                      className={`text-[10px] mt-0.5 ${
                        activeEngine === 'neural' ? 'text-paper/75' : 'text-muted'
                      }`}
                    >
                      {t('settings.neuralTtsSub')}
                    </span>
                  </button>
                </div>

                {/* Neural TTS Model Manager */}
                {activeEngine === 'neural' ? (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-rule bg-paper-2/70 px-3.5 py-2.5 text-xs text-muted leading-relaxed">
                      {t('settings.neuralBanner')}
                    </div>

                    {/* Accent filter tabs */}
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: 'all', label: `${t('common.all')} (${NEURAL_VOICE_MODELS.length})` },
                          { id: 'en-US', label: t('common.us') },
                          { id: 'en-GB', label: t('common.uk') },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setNeuralAccentFilter(tab.id)}
                          className={`rounded-[10px] border py-1.5 text-[11px] font-semibold transition-colors min-h-[36px] ${
                            neuralAccentFilter === tab.id
                              ? 'border-accent bg-accent-soft text-accent-soft-ink'
                              : 'border-rule bg-paper-2 text-muted hover:text-ink'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Voice model cards */}
                    <div className="space-y-2">
                      {filteredNeuralModels.map((model) => {
                        const isDownloaded = storedNeuralIds.includes(model.id);
                        const isActive = isDownloaded && activeNeuralId === model.id;
                        const isDownloading = downloadingId === model.id;
                        const isPreviewing = previewingId === model.id;
                        const pct = isDownloading ? downloadProgress?.percent ?? 1 : 0;

                        return (
                          <div
                            key={model.id}
                            className={`rounded-2xl border p-3 transition-colors ${
                              isActive
                                ? 'border-accent bg-accent-soft/65 ring-1 ring-accent'
                                : 'border-rule bg-paper-2'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-sm font-bold text-ink">{model.name}</span>
                                  {model.recommended && !isActive && (
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                                      · {t('settings.recommended')}
                                    </span>
                                  )}
                                  {isActive && (
                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-accent">
                                      <Check className="w-3 h-3 stroke-[2.8]" aria-hidden="true" />
                                      {t('settings.active')}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] font-mono text-muted mt-0.5">
                                  {model.accent === 'en-GB' ? 'UK' : 'US'} · {model.gender} · {model.quality} · {model.sizeLabel}
                                </p>
                              </div>
                            </div>

                            <p className="text-xs text-muted mt-1.5 leading-relaxed">
                              {model.style}
                            </p>

                            {/* Download progress bar */}
                            {isDownloading ? (
                              <div className="mt-2.5 space-y-2">
                                <div className="flex items-center justify-between text-[11px] font-mono text-ink">
                                  <span className="inline-flex items-center gap-1.5">
                                    <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" aria-hidden="true" />
                                    <span>{t('settings.downloading', { pct })}</span>
                                  </span>
                                  {downloadProgress && downloadProgress.totalBytes > 0 && (
                                    <span className="text-muted">
                                      {formatMb(downloadProgress.loadedBytes)} / {formatMb(downloadProgress.totalBytes)}
                                    </span>
                                  )}
                                </div>
                                <div className="h-2 w-full rounded-full bg-paper-3 overflow-hidden">
                                  <div
                                    className="h-full bg-accent rounded-full transition-all duration-150"
                                    style={{ width: `${Math.max(3, pct)}%` }}
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={handleCancelDownload}
                                  className="text-xs font-semibold text-err hover:underline min-h-[32px]"
                                >
                                  {t('settings.cancelDownload')}
                                </button>
                              </div>
                            ) : isDownloaded ? (
                              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateAudioPrefs({
                                      engine: 'neural',
                                      neuralVoiceId: model.id,
                                      accent: model.accent,
                                    });
                                    setTtsFeedback(null);
                                  }}
                                  disabled={isActive}
                                  className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-xs font-semibold transition-colors min-h-[38px] ${
                                    isActive
                                      ? 'border-accent bg-accent text-accent-ink'
                                      : 'border-rule bg-paper text-ink hover:border-ink/40'
                                  }`}
                                >
                                  {isActive ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                                      <span>{t('settings.selected')}</span>
                                    </>
                                  ) : (
                                    <span>{t('settings.useVoice')}</span>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handlePreviewNeuralModel(model.id)}
                                  aria-label={`${t('settings.preview')} ${model.name}`}
                                  className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[38px]"
                                >
                                  {isPreviewing ? (
                                    <>
                                      <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" aria-hidden="true" />
                                      <span>{t('settings.playing')}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Volume2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                                      <span>{t('settings.preview')}</span>
                                    </>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleRemoveModel(model.id)}
                                  aria-label={`Remove ${model.name}`}
                                  className="inline-flex items-center justify-center rounded-[10px] border border-rule bg-paper px-2.5 py-1.5 text-muted hover:text-err hover:border-err/40 transition-colors min-h-[38px] min-w-[38px]"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            ) : (
                              <div className="mt-2.5">
                                <button
                                  type="button"
                                  onClick={() => void handleDownloadModel(model.id)}
                                  disabled={Boolean(downloadingId) || loadingStored}
                                  className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink hover:border-accent hover:text-accent transition-colors min-h-[40px] disabled:opacity-50"
                                >
                                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{t('settings.downloadModel', { size: model.sizeLabel })}</span>
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Offline Storage Summary */}
                    {storedNeuralIds.length > 0 && (
                      <div className="flex items-center justify-between gap-2 pt-1 text-xs text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <HardDrive className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {t('settings.modelsOffline', {
                              count: storedNeuralIds.length,
                              unit:
                                storedNeuralIds.length === 1
                                  ? t('settings.modelSingular')
                                  : t('settings.modelPlural'),
                              mb: storedApproxMb,
                            })}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleClearAllModels()}
                          disabled={Boolean(downloadingId)}
                          className="text-xs font-semibold text-err hover:underline disabled:opacity-50"
                        >
                          {t('settings.removeAll')}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Device / Browser Voice Options */
                  <div className="space-y-3">
                    <div>
                      <span className="block text-xs font-semibold text-ink mb-1.5">
                        {t('settings.defaultAccent')}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'en-US', label: t('common.us') },
                            { id: 'en-GB', label: t('common.uk') },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              updateAudioPrefs({ accent: opt.id, browserVoiceName: '' })
                            }
                            className={`rounded-[10px] border py-2 text-xs font-semibold transition-colors min-h-[40px] ${
                              data.audioPrefs.accent === opt.id
                                ? 'bg-ink text-paper border-ink'
                                : 'bg-paper-2 text-ink-2 border-rule hover:border-ink/40'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="browser-voice-select"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        {t('settings.systemVoice')}
                      </label>
                      <select
                        id="browser-voice-select"
                        value={data.audioPrefs.browserVoiceName ?? ''}
                        onChange={(e) => {
                          const chosenName = e.target.value;
                          const matched = browserVoices.find((v) => v.name === chosenName);
                          const inferredAccent = matched?.lang.toLowerCase().startsWith('en-gb')
                            ? 'en-GB'
                            : matched?.lang.toLowerCase().startsWith('en-us')
                              ? 'en-US'
                              : data.audioPrefs.accent;
                          updateAudioPrefs({
                            browserVoiceName: chosenName,
                            accent: inferredAccent,
                          });
                        }}
                        className="w-full rounded-[10px] border border-rule bg-paper-2 px-3 py-2.5 text-xs text-ink min-h-[42px]"
                      >
                        <option value="">
                          {t('settings.autoNaturalVoice')}
                        </option>
                        {browserVoices.map((voice) => (
                          <option key={`${voice.name}-${voice.lang}`} value={voice.name}>
                            {voice.name} ({voice.lang})
                          </option>
                        ))}
                      </select>
                      {neuralSupported && (
                        <p className="mt-1.5 text-[11px] text-muted leading-relaxed">
                          {t('settings.wantRicherVoice')}{' '}
                          <button
                            type="button"
                            onClick={() => handleSwitchEngine('neural')}
                            className="font-semibold text-accent hover:underline"
                          >
                            {t('settings.neuralTts')}
                          </button>{' '}
                          {t('settings.toDownloadAiVoices')}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {ttsFeedback && (
                  <p
                    className={`text-xs rounded-[10px] px-3 py-2 leading-relaxed ${
                      ttsFeedback.type === 'ok'
                        ? 'bg-accent-soft text-accent-soft-ink'
                        : 'bg-err-soft text-err-ink'
                    }`}
                  >
                    {ttsFeedback.text}
                  </p>
                )}

                {/* Speech Speed (applies to both Neural TTS and Device Voice) */}
                <div>
                  <span className="block text-xs font-semibold text-ink mb-1.5">
                    {t('settings.defaultSpeechSpeed')}
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {[0.75, 0.9, 0.95, 1.1].map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => updateAudioPrefs({ rate: spd })}
                        className={`rounded-[10px] border py-2 text-xs font-semibold font-mono tabular-nums transition-colors min-h-[40px] ${
                          data.audioPrefs.rate === spd
                            ? 'border-accent bg-accent-soft text-accent-soft-ink'
                            : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            );
          })()}

          <hr className="border-rule" />

          {/* Daily Study Goal & Reminders */}
          <section className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-ink">{t('settings.remindersTitle')}</h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  {t('settings.remindersDesc')}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={data.reminder.enabled}
                onClick={() => void handleEnableReminders(!data.reminder.enabled)}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors ${
                  data.reminder.enabled
                    ? 'bg-accent border-accent'
                    : 'bg-paper-3 border-rule'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-paper transition-transform ${
                    data.reminder.enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="reminder-time"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {t('settings.reminderTime')}
                </label>
                <input
                  id="reminder-time"
                  type="time"
                  value={data.reminder.time}
                  onChange={(e) => updateReminder({ time: e.target.value, lastNotifiedDate: undefined })}
                  className="w-full rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2.5 text-sm text-ink font-mono tabular-nums min-h-[44px]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-ink mb-1.5">
                  {t('settings.activeDays')}
                </span>
                <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                  {WEEKDAY_IDS.map((dayId) => {
                    const active = data.reminder.days.includes(dayId);
                    return (
                      <button
                        key={dayId}
                        type="button"
                        onClick={() => handleToggleDay(dayId)}
                        className={`min-w-0 rounded-[10px] py-2 px-0.5 text-[11px] sm:text-xs font-semibold border transition-colors min-h-[40px] truncate ${
                          active
                            ? 'bg-ink text-paper border-ink'
                            : 'bg-paper-2 text-muted border-rule hover:text-ink'
                        }`}
                      >
                        {weekdayLabel(dayId)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-ink mb-1.5">
                  {t('settings.dailyXpTarget')}
                </span>
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  {DAILY_GOALS.map((xp) => {
                    const active = data.reminder.dailyGoalXp === xp;
                    return (
                      <button
                        key={xp}
                        type="button"
                        onClick={() => updateReminder({ dailyGoalXp: xp })}
                        className={`min-w-0 rounded-[10px] border py-2 px-1 text-[11px] sm:text-xs font-semibold font-mono tabular-nums transition-colors min-h-[40px] ${
                          active
                            ? 'border-accent bg-accent-soft text-accent-soft-ink'
                            : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                        }`}
                      >
                        {xp} XP
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-muted">
                  {t('settings.permission')}: <strong className="font-semibold text-ink">{notifPermission}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => void handleSendTestNotification()}
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[40px]"
                >
                  <Bell className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                  <span>{t('settings.sendTestNotif')}</span>
                </button>
              </div>

              {notifFeedback && (
                <p className="text-xs text-accent-soft-ink bg-accent-soft rounded-[10px] px-3 py-2 leading-relaxed">
                  {notifFeedback}
                </p>
              )}
            </div>
          </section>

          <hr className="border-rule" />

          {/* Offline & PWA Install */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold text-ink">{t('settings.offlineTitle')}</h3>
            <p className="text-xs text-muted leading-relaxed">
              {t('settings.offlineDesc')}
            </p>
            <div>
              <PWAInstallButton variant="primary" />
            </div>
          </section>

          <hr className="border-rule" />

          {/* Local Backup & Reset */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold text-ink">{t('settings.backupTitle')}</h3>
            <p className="text-xs text-muted leading-relaxed">
              {t('settings.backupDesc')}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[44px]"
              >
                <Download className="w-4 h-4 text-muted" aria-hidden="true" />
                <span>{t('settings.exportJson')}</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[44px]"
              >
                <Upload className="w-4 h-4 text-muted" aria-hidden="true" />
                <span>{t('settings.importJson')}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            <button
              type="button"
              onClick={handleDownloadVocabCsv}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[44px]"
            >
              <FileSpreadsheet className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>{t('settings.exportCsv')}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadStudyNotebook}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[44px]"
            >
              <BookText className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>{t('settings.exportNotebook')}</span>
            </button>

            {backupFeedback && (
              <p
                className={`text-xs flex items-center gap-1.5 font-medium ${
                  backupFeedback.type === 'ok' ? 'text-ok' : 'text-err'
                }`}
              >
                {backupFeedback.type === 'ok' && <Check className="w-3.5 h-3.5 shrink-0" />}
                <span>{backupFeedback.text}</span>
              </p>
            )}

            <div className="pt-2">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-err hover:underline min-h-[36px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('settings.resetData')}</span>
                </button>
              ) : (
                <div className="rounded-xl border border-err/30 bg-err-soft p-3.5 space-y-2.5">
                  <p className="text-xs text-err-ink leading-relaxed">
                    {t('settings.resetConfirmText')}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetAllProgress();
                        setConfirmReset(false);
                        setBackupFeedback({ type: 'ok', text: t('settings.backupCleared') });
                      }}
                      className="rounded-[10px] border border-err bg-err px-3 py-1.5 text-xs font-semibold text-accent-ink hover:opacity-90 min-h-[36px]"
                    >
                      {t('settings.resetConfirmBtn')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-[10px] border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink min-h-[36px]"
                    >
                      {t('common.cancel')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
          </>
          )}
        </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
