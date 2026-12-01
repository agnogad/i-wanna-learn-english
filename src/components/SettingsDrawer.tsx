import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BookText,
  Check,
  Download,
  FileSpreadsheet,
  Moon,
  RotateCcw,
  Sun,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import { ALL_VOCABULARY } from '../data/vocabulary';
import { ALL_GRAMMAR_LESSONS } from '../data/grammar';
import { WRITING_PROMPTS } from '../data/writingPrompts';
import { DIALOGUE_SCENARIOS } from '../data/dialogues';
import { speakText } from '../utils/speech';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  store: AppStore;
}

const WEEKDAYS = [
  { id: 1, label: 'Mon' },
  { id: 2, label: 'Tue' },
  { id: 3, label: 'Wed' },
  { id: 4, label: 'Thu' },
  { id: 5, label: 'Fri' },
  { id: 6, label: 'Sat' },
  { id: 0, label: 'Sun' },
];

const DAILY_GOALS = [30, 60, 100, 150];

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({ open, onClose, store }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [notifFeedback, setNotifFeedback] = useState<string | null>(null);
  const [backupFeedback, setBackupFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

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

  if (!open) return null;

  const {
    data,
    setTheme,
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
    setBackupFeedback({ type: 'ok', text: 'Backup downloaded to your device.' });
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
        setBackupFeedback({ type: 'ok', text: 'Local progress restored successfully.' });
      } else {
        setBackupFeedback({ type: 'err', text: result.error ?? 'Import failed.' });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end bg-scrim backdrop-blur-xs t-scrim-enter"
      role="dialog"
      aria-modal="true"
      aria-label="Preferences"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full sm:max-w-md max-h-[88vh] sm:max-h-full sm:h-full overflow-y-auto bg-paper rounded-t-[28px] sm:rounded-none border-t sm:border-t-0 sm:border-l border-rule surface-float flex flex-col t-sheet-enter sm:t-drawer-enter pb-safe">
        <div className="sm:hidden w-10 h-1.5 rounded-full bg-rule mx-auto mt-2.5 shrink-0" aria-hidden="true" />
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 sm:py-4 border-b border-rule bg-paper/95 backdrop-blur-md">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Preferences</h2>
            <p className="text-xs text-muted mt-0.5">
              Stored privately on this device
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preferences"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-muted hover:bg-paper-2 hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8 flex-1">
          {/* Appearance */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold text-ink">Appearance</h3>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl border border-rule bg-paper-2">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex items-center justify-center gap-2 rounded-[9px] py-2.5 text-sm font-semibold transition-colors min-h-[44px] ${
                  data.theme === 'light'
                    ? 'bg-ink text-paper'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex items-center justify-center gap-2 rounded-[9px] py-2.5 text-sm font-semibold transition-colors min-h-[44px] ${
                  data.theme === 'dark'
                    ? 'bg-ink text-paper'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span>Dark</span>
              </button>
            </div>
          </section>

          <hr className="border-rule" />

          {/* Voice & Speech Defaults */}
          <section className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-ink">Voice & Speech Defaults</h3>
                <p className="mt-0.5 text-xs text-muted">
                  Applied across vocabulary, reading aloud, and reference audio.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakText('Good habits compound quietly every single day.', {
                    accent: data.audioPrefs.accent,
                    rate: data.audioPrefs.rate,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[36px] shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5 text-accent" />
                <span>Test</span>
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <span className="block text-xs font-semibold text-ink mb-1.5">Default Accent</span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'en-US', label: 'American (US)' },
                      { id: 'en-GB', label: 'British (UK)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateAudioPrefs({ accent: opt.id })}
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
                <span className="block text-xs font-semibold text-ink mb-1.5">
                  Default Speech Speed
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
            </div>
          </section>

          <hr className="border-rule" />

          {/* Daily Study Goal & Reminders */}
          <section className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-ink">Daily Study Reminders</h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  Receive browser notifications and in-app nudges if your daily goal is unmet.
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
                  Reminder Time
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
                  Active Days
                </span>
                <div className="grid grid-cols-7 gap-1.5">
                  {WEEKDAYS.map((day) => {
                    const active = data.reminder.days.includes(day.id);
                    return (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => handleToggleDay(day.id)}
                        className={`rounded-[10px] py-2 text-xs font-semibold border transition-colors min-h-[40px] ${
                          active
                            ? 'bg-ink text-paper border-ink'
                            : 'bg-paper-2 text-muted border-rule hover:text-ink'
                        }`}
                      >
                        {day.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-ink mb-1.5">
                  Daily XP Target
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {DAILY_GOALS.map((xp) => {
                    const active = data.reminder.dailyGoalXp === xp;
                    return (
                      <button
                        key={xp}
                        type="button"
                        onClick={() => updateReminder({ dailyGoalXp: xp })}
                        className={`rounded-[10px] border py-2 text-xs font-semibold font-mono tabular-nums transition-colors min-h-[40px] ${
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
                  Permission: <strong className="font-semibold text-ink">{notifPermission}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => void handleSendTestNotification()}
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[40px]"
                >
                  <Bell className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                  <span>Send Test Notification</span>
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
            <h3 className="text-sm font-bold text-ink">Offline App & Storage</h3>
            <p className="text-xs text-muted leading-relaxed">
              IWLE (I Wanna Learn English) caches all vocabulary entries, grammar lessons, interactive exercises, and interface assets directly in your browser so you can study without Wi-Fi.
            </p>
            <div>
              <PWAInstallButton variant="primary" />
            </div>
          </section>

          <hr className="border-rule" />

          {/* Local Backup & Reset */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold text-ink">Local Data Backup</h3>
            <p className="text-xs text-muted leading-relaxed">
              No account or cloud sync is used. Export a JSON snapshot anytime to move your progress to another browser or device.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[44px]"
              >
                <Download className="w-4 h-4 text-muted" aria-hidden="true" />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[44px]"
              >
                <Upload className="w-4 h-4 text-muted" aria-hidden="true" />
                <span>Import JSON</span>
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
              <span>Export Vocabulary CSV (Anki / Spreadsheet)</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadStudyNotebook}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[44px]"
            >
              <BookText className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>Export Study Notebook (.md)</span>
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
                  <span>Reset all local study data</span>
                </button>
              ) : (
                <div className="rounded-xl border border-err/30 bg-err-soft p-3.5 space-y-2.5">
                  <p className="text-xs text-err-ink leading-relaxed">
                    Erase all mastered words, quiz history, streaks, and custom videos from this browser?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetAllProgress();
                        setConfirmReset(false);
                        setBackupFeedback({ type: 'ok', text: 'All local progress has been cleared.' });
                      }}
                      className="rounded-[10px] border border-err bg-err px-3 py-1.5 text-xs font-semibold text-accent-ink hover:opacity-90 min-h-[36px]"
                    >
                      Yes, Reset Everything
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-[10px] border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink min-h-[36px]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
};
