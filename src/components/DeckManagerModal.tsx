import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import {
  CheckCircle2,
  Download,
  FolderPlus,
  Layers,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level, VocabItem } from '../types';
import { SHEET_SPRING, useIsMobile, useScrollLock } from './MotionPrimitives';
import { useI18n } from '../i18n';

interface DeckManagerModalProps {
  open: boolean;
  onClose: () => void;
  store: AppStore;
  onSelectDeckToStudy: (deckName: string) => void;
}

type ModalTab = 'decks' | 'import' | 'export';

function parseDelimitedLine(line: string, delimiter: string): string[] {
  if (delimiter === '\t') {
    return line.split('\t').map((c) => c.trim());
  }
  const result: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

function parseBulkVocabInput(
  raw: string,
  targetDeck: string,
  defaultLevel: Level
): VocabItem[] {
  const trimmed = raw.trim();
  if (!trimmed) return [];

  // Try JSON array first
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      const arr = Array.isArray(parsed)
        ? parsed
        : Array.isArray((parsed as { words?: unknown[] })?.words)
          ? (parsed as { words: unknown[] }).words
          : [];
      const items: VocabItem[] = [];
      arr.forEach((entry, idx) => {
        if (!entry || typeof entry !== 'object') return;
        const obj = entry as Record<string, unknown>;
        const word = String(obj.word ?? obj.term ?? obj.front ?? '').trim();
        const definition = String(obj.definition ?? obj.meaning ?? obj.back ?? '').trim();
        if (!word || !definition) return;
        const posRaw = String(obj.pos ?? 'noun').toLowerCase();
        const pos: VocabItem['pos'] =
          posRaw === 'verb' || posRaw === 'adj' || posRaw === 'adv' || posRaw === 'phrase'
            ? posRaw
            : 'noun';
        const lvlRaw = String(obj.level ?? defaultLevel).toLowerCase();
        const level: Level =
          lvlRaw === 'beginner' || lvlRaw === 'intermediate' || lvlRaw === 'advanced'
            ? lvlRaw
            : defaultLevel;
        items.push({
          id: `custom-imp-${Date.now()}-${idx}`,
          word,
          pos,
          ipa: String(obj.ipa ?? '').trim() || `/${word.toLowerCase()}/`,
          definition,
          example:
            String(obj.example ?? '').trim() ||
            `I used “${word}” in my English practice today.`,
          level,
          category: String(obj.category ?? targetDeck).trim() || targetDeck,
        });
      });
      return items;
    } catch {
      // fall through to delimited parser
    }
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

  const items: VocabItem[] = [];
  lines.forEach((line, idx) => {
    const delimiter = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ',';
    const cols = parseDelimitedLine(line, delimiter);
    if (cols.length < 2) return;
    const word = cols[0].replace(/^["']|["']$/g, '').trim();
    const definition = cols[1].replace(/^["']|["']$/g, '').trim();
    // Skip header rows
    if (
      idx === 0 &&
      ['word', 'term', 'front'].includes(word.toLowerCase()) &&
      ['definition', 'meaning', 'back'].includes(definition.toLowerCase())
    ) {
      return;
    }
    if (!word || !definition) return;
    const example =
      (cols[2] ?? '').replace(/^["']|["']$/g, '').trim() ||
      `I practiced using “${word}” in a sentence today.`;
    const ipa = (cols[3] ?? '').replace(/^["']|["']$/g, '').trim() || `/${word.toLowerCase()}/`;

    items.push({
      id: `custom-imp-${Date.now()}-${idx}`,
      word,
      pos: word.includes(' ') ? 'phrase' : 'noun',
      ipa,
      definition,
      example,
      level: defaultLevel,
      category: targetDeck,
    });
  });

  return items;
}

function triggerTextDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function csvEscape(val: string): string {
  const safe = val.replace(/"/g, '""');
  return /[",\n\r]/.test(safe) ? `"${safe}"` : safe;
}

export const DeckManagerModal: React.FC<DeckManagerModalProps> = ({
  open,
  onClose,
  store,
  onSelectDeckToStudy,
}) => {
  const { data, addCustomDeck, removeCustomDeck, importCustomVocabBulk } = store;
  const { t, levelLabel } = useI18n();
  const isMobile = useIsMobile();
  const dragControls = useDragControls();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [tab, setTab] = useState<ModalTab>('decks');
  const [newDeckName, setNewDeckName] = useState('');
  const [targetDeck, setTargetDeck] = useState<string>(data.customDecks[0] ?? 'Personal Deck');
  const [importLevel, setImportLevel] = useState<Level>('intermediate');
  const [rawImport, setRawImport] = useState('');
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [exportDeckFilter, setExportDeckFilter] = useState<string>('ALL_CUSTOM');

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!data.customDecks.includes(targetDeck)) {
      setTargetDeck(data.customDecks[0] ?? 'Personal Deck');
    }
  }, [data.customDecks, targetDeck]);

  const parsedPreview = useMemo(
    () => parseBulkVocabInput(rawImport, targetDeck, importLevel),
    [rawImport, targetDeck, importLevel]
  );

  const deckWordCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const d of data.customDecks) counts[d] = 0;
    for (const w of data.customVocab) {
      counts[w.category] = (counts[w.category] ?? 0) + 1;
    }
    return counts;
  }, [data.customDecks, data.customVocab]);

  const exportableWords = useMemo(() => {
    if (exportDeckFilter === 'ALL_CUSTOM') return data.customVocab;
    return data.customVocab.filter((w) => w.category === exportDeckFilter);
  }, [data.customVocab, exportDeckFilter]);

  const handleCreateDeck = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newDeckName.trim();
    if (!clean) return;
    addCustomDeck(clean);
    setTargetDeck(clean);
    setNewDeckName('');
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      setRawImport(text);
      setImportNotice(null);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleRunImport = () => {
    if (parsedPreview.length === 0) return;
    const { added, skipped } = importCustomVocabBulk(parsedPreview);
    setImportNotice(t('decks.importSuccess', { added, skipped }));
    setRawImport('');
  };

  const handleExport = (format: 'tsv' | 'csv' | 'json') => {
    if (exportableWords.length === 0) return;
    const slug =
      exportDeckFilter === 'ALL_CUSTOM'
        ? 'iwle-custom-vocab'
        : `iwle-${exportDeckFilter.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

    if (format === 'json') {
      triggerTextDownload(
        `${slug}.json`,
        JSON.stringify(exportableWords, null, 2),
        'application/json'
      );
      return;
    }

    if (format === 'tsv') {
      // Anki-friendly tab-separated format: Front \t Back \t Example \t Tags
      const rows = exportableWords.map((w) =>
        [
          w.word.replace(/\t/g, ' '),
          `${w.definition} (${w.ipa})`.replace(/\t/g, ' '),
          w.example.replace(/\t/g, ' '),
          w.category.replace(/\s+/g, '_'),
        ].join('\t')
      );
      triggerTextDownload(`${slug}-anki.tsv`, rows.join('\n'), 'text/tab-separated-values');
      return;
    }

    const header = 'word,definition,example,ipa,pos,level,category';
    const rows = exportableWords.map((w) =>
      [w.word, w.definition, w.example, w.ipa, w.pos, w.level, w.category]
        .map(csvEscape)
        .join(',')
    );
    triggerTextDownload(`${slug}.csv`, [header, ...rows].join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t('decks.title')}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/45 backdrop-blur-xs"
          />

          <motion.div
            initial={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={isMobile ? { y: 0 } : { opacity: 1, scale: 1, y: 0 }}
            exit={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 10 }}
            transition={SHEET_SPRING}
            drag={isMobile ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 320 }}
            dragElastic={{ top: 0.04, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 500) onClose();
            }}
            className="relative z-10 w-full max-w-xl max-h-[88dvh] flex flex-col overflow-hidden rounded-t-[28px] sm:rounded-[28px] border border-rule bg-paper-2 surface-float"
          >
            {isMobile && (
              <div
                onPointerDown={(e) => dragControls.start(e)}
                className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing touch-none shrink-0"
              >
                <span className="w-10 h-1.5 rounded-full bg-rule" />
              </div>
            )}

            {/* Header */}
            <div className="px-5 sm:px-6 pt-3 sm:pt-5 pb-3 border-b border-rule flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-accent-soft text-accent-soft-ink flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </span>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-ink truncate">
                  {t('decks.title')}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('common.close')}
                className="w-9 h-9 rounded-full border border-rule bg-paper flex items-center justify-center text-muted hover:text-ink shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-5 sm:px-6 pt-3 flex items-center gap-1.5 shrink-0">
              {(
                [
                  { id: 'decks', label: t('decks.tabDecks') },
                  { id: 'import', label: t('decks.tabImport') },
                  { id: 'export', label: t('decks.tabExport') },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setImportNotice(null);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors min-h-[34px] ${
                    tab === item.id
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-paper border-rule text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
              {tab === 'decks' && (
                <>
                  <form onSubmit={handleCreateDeck} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newDeckName}
                      onChange={(e) => setNewDeckName(e.target.value)}
                      placeholder={t('decks.createPlaceholder')}
                      className="flex-1 rounded-xl border border-rule bg-paper px-3.5 py-2 text-sm text-ink placeholder:text-muted min-h-[42px]"
                    />
                    <button
                      type="submit"
                      disabled={!newDeckName.trim()}
                      className="btn-meadow inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold min-h-[42px] shrink-0 disabled:opacity-45"
                    >
                      <FolderPlus className="w-3.5 h-3.5" />
                      <span>{t('decks.createBtn')}</span>
                    </button>
                  </form>

                  <div className="space-y-2">
                    {data.customDecks.map((deck) => {
                      const count = deckWordCounts[deck] ?? 0;
                      return (
                        <div
                          key={deck}
                          className="rounded-2xl border border-rule bg-paper px-4 py-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-ink truncate">{deck}</p>
                            <p className="text-xs text-muted tabular-nums">
                              {t('decks.wordsCount', { count })}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onSelectDeckToStudy(deck);
                                onClose();
                              }}
                              className="rounded-full bg-accent-soft text-accent-soft-ink px-3 py-1.5 text-xs font-bold hover:opacity-90 min-h-[34px]"
                            >
                              {t('decks.studyDeck')}
                            </button>
                            {deck !== 'Personal Deck' && (
                              <button
                                type="button"
                                onClick={() => removeCustomDeck(deck)}
                                aria-label={`Delete ${deck}`}
                                className="w-8 h-8 rounded-lg border border-rule bg-paper-2 flex items-center justify-center text-muted hover:text-err hover:border-err/50"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {tab === 'import' && (
                <div className="space-y-3.5">
                  <p className="text-xs text-muted leading-relaxed">{t('decks.importHint')}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label className="space-y-1">
                      <span className="text-[11px] font-semibold text-muted">
                        {t('decks.chooseDeck')}
                      </span>
                      <select
                        value={targetDeck}
                        onChange={(e) => setTargetDeck(e.target.value)}
                        className="w-full rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink min-h-[40px]"
                      >
                        {data.customDecks.map((deck) => (
                          <option key={deck} value={deck}>
                            {deck}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="space-y-1">
                      <span className="text-[11px] font-semibold text-muted">CEFR</span>
                      <select
                        value={importLevel}
                        onChange={(e) => setImportLevel(e.target.value as Level)}
                        className="w-full rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink min-h-[40px]"
                      >
                        <option value="beginner">{levelLabel('beginner')}</option>
                        <option value="intermediate">{levelLabel('intermediate')}</option>
                        <option value="advanced">{levelLabel('advanced')}</option>
                      </select>
                    </label>
                  </div>

                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".tsv,.csv,.txt,.json"
                      onChange={handleFileSelected}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full rounded-xl border border-dashed border-accent/55 bg-paper px-4 py-3 text-xs font-bold text-accent hover:bg-accent-soft/40 transition-colors inline-flex items-center justify-center gap-2 min-h-[44px]"
                    >
                      <Upload className="w-4 h-4" />
                      <span>{t('decks.uploadFile')}</span>
                    </button>
                  </div>

                  <textarea
                    rows={5}
                    value={rawImport}
                    onChange={(e) => {
                      setRawImport(e.target.value);
                      setImportNotice(null);
                    }}
                    placeholder={t('decks.pastePlaceholder')}
                    className="w-full rounded-xl border border-rule bg-paper p-3 text-xs font-mono text-ink placeholder:text-muted/75 leading-relaxed"
                  />

                  {parsedPreview.length > 0 && (
                    <div className="rounded-xl border border-accent/35 bg-accent-soft/35 px-3.5 py-2.5 flex items-center justify-between gap-3">
                      <span className="text-xs font-bold text-accent-soft-ink tabular-nums">
                        {t('decks.previewCount', { count: parsedPreview.length })}
                      </span>
                      <button
                        type="button"
                        onClick={handleRunImport}
                        className="btn-meadow inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold min-h-[36px]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t('decks.importBtn', { count: parsedPreview.length })}</span>
                      </button>
                    </div>
                  )}

                  {importNotice && (
                    <p className="rounded-xl bg-ok-soft text-ok-ink px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{importNotice}</span>
                    </p>
                  )}
                </div>
              )}

              {tab === 'export' && (
                <div className="space-y-4">
                  <p className="text-xs text-muted leading-relaxed">{t('decks.exportHint')}</p>

                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-muted">
                      {t('decks.chooseDeck')}
                    </span>
                    <select
                      value={exportDeckFilter}
                      onChange={(e) => setExportDeckFilter(e.target.value)}
                      className="w-full rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink min-h-[42px]"
                    >
                      <option value="ALL_CUSTOM">
                        {t('decks.allPersonal')} ({data.customVocab.length})
                      </option>
                      {data.customDecks.map((deck) => (
                        <option key={deck} value={deck}>
                          {deck} ({deckWordCounts[deck] ?? 0})
                        </option>
                      ))}
                    </select>
                  </label>

                  {exportableWords.length === 0 ? (
                    <p className="text-xs text-muted rounded-xl border border-rule bg-paper p-4 text-center">
                      {t('decks.noCustomWords')}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleExport('tsv')}
                        className="btn-meadow inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-3 text-xs font-bold min-h-[46px]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t('decks.exportAnki')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExport('csv')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rule bg-paper px-3.5 py-3 text-xs font-bold text-ink hover:border-accent min-h-[46px]"
                      >
                        <Download className="w-3.5 h-3.5 text-accent" />
                        <span>{t('decks.exportCsv')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExport('json')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rule bg-paper px-3.5 py-3 text-xs font-bold text-ink hover:border-accent min-h-[46px]"
                      >
                        <Download className="w-3.5 h-3.5 text-accent" />
                        <span>{t('decks.exportJson')}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
