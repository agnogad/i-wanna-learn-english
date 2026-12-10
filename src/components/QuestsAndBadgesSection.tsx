import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Feather,
  Flame,
  Headphones,
  Layers,
  Mic,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import { AnimatedProgressFill, CelebrationBurst } from './MotionPrimitives';
import { useI18n } from '../i18n';
import type { TranslationKey } from '../i18n/translations';

interface QuestsAndBadgesSectionProps {
  store: AppStore;
}

const BADGE_COPY: Record<string, { title: TranslationKey; desc: TranslationKey }> = {
  'badge-first-xp': { title: 'badge.firstXp', desc: 'badge.firstXpDesc' },
  'badge-streak-7': { title: 'badge.streak7', desc: 'badge.streak7Desc' },
  'badge-vocab-50': { title: 'badge.vocab50', desc: 'badge.vocab50Desc' },
  'badge-grammar-5': { title: 'badge.grammar5', desc: 'badge.grammar5Desc' },
  'badge-listening-5': { title: 'badge.listening5', desc: 'badge.listening5Desc' },
  'badge-reading-3': { title: 'badge.reading3', desc: 'badge.reading3Desc' },
  'badge-shadow-3': { title: 'badge.shadow3', desc: 'badge.shadow3Desc' },
  'badge-fixer-10': { title: 'badge.fixer10', desc: 'badge.fixer10Desc' },
};

const QUEST_TITLE_KEY: Record<'vocab' | 'questions' | 'xp' | 'minutes', TranslationKey> = {
  vocab: 'quests.vocabTitle',
  questions: 'quests.questionsTitle',
  xp: 'quests.xpTitle',
  minutes: 'quests.minutesTitle',
};

function renderBadgeIcon(icon: string, achieved: boolean) {
  const cls = `w-4 h-4 ${achieved ? 'text-accent' : 'text-muted'}`;
  switch (icon) {
    case 'flame':
      return <Flame className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'headphones':
      return <Headphones className={cls} />;
    case 'feather':
      return <Feather className={cls} />;
    case 'mic':
      return <Mic className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

export const QuestsAndBadgesSection: React.FC<QuestsAndBadgesSectionProps> = ({ store }) => {
  const { data, stats, useStreakFreeze, claimWeeklyQuest } = store;
  const { t } = useI18n();
  const [freezeNotice, setFreezeNotice] = useState(false);
  const [celebratingQuestId, setCelebratingQuestId] = useState<string | null>(null);

  const earnedBadgesCount = stats.badges.filter((b) => b.achieved).length;

  const handleUseFreeze = () => {
    const ok = useStreakFreeze();
    if (ok) {
      setFreezeNotice(true);
      window.setTimeout(() => setFreezeNotice(false), 4000);
    }
  };

  const handleClaim = (questId: string, bonusXp: number) => {
    claimWeeklyQuest(questId, bonusXp);
    setCelebratingQuestId(questId);
    window.setTimeout(() => setCelebratingQuestId(null), 1600);
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
      {/* Weekly Quests & Streak Freeze Card */}
      <div className="lg:col-span-7 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-ink">{t('quests.title')}</h2>
              <p className="text-xs text-muted mt-0.5">{t('quests.subtitle')}</p>
            </div>
            <span className="font-mono text-xs font-bold text-accent tabular-nums shrink-0">
              {stats.weeklyQuests.filter((q) => q.current >= q.target).length} / {stats.weeklyQuests.length}
            </span>
          </div>

          {/* Hairline-Separated Quest Rows (No nested boxes) */}
          <div className="divide-y divide-rule-2">
            {stats.weeklyQuests.map((q) => {
              const pct = Math.min(100, Math.round((q.current / q.target) * 100));
              const completed = q.current >= q.target;
              const canClaim = completed && !q.claimed;

              return (
                <div
                  key={q.id}
                  className="relative py-3.5 first:pt-1 last:pb-1 space-y-2"
                >
                  <CelebrationBurst active={celebratingQuestId === q.id} />
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0 flex items-baseline gap-2 flex-wrap">
                      <p className="text-sm font-bold text-ink leading-snug">
                        {t(QUEST_TITLE_KEY[q.type])}
                      </p>
                      <span className="font-mono text-[11px] text-muted tabular-nums">
                        {Math.min(q.current, q.target)} / {q.target}
                      </span>
                    </div>

                    {canClaim ? (
                      <button
                        type="button"
                        onClick={() => handleClaim(q.id, q.bonusXp)}
                        className="btn-meadow inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold shrink-0 min-h-[32px]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t('quests.claimXp', { xp: q.bonusXp })}</span>
                      </button>
                    ) : q.claimed ? (
                      <span className="inline-flex items-center gap-1 text-ok-ink text-xs font-bold shrink-0">
                        <Check className="w-3.5 h-3.5" />
                        <span>{t('quests.claimed')}</span>
                      </span>
                    ) : (
                      <span className="font-mono text-xs font-bold text-accent shrink-0 tabular-nums">
                        +{q.bonusXp} XP
                      </span>
                    )}
                  </div>

                  <div className="h-2 w-full rounded-full bg-paper-3 overflow-hidden">
                    <AnimatedProgressFill
                      percent={pct}
                      className={completed ? 'bg-ok' : 'bg-accent'}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Integrated Streak Freeze Strip (Single Clean Status + Rescue CTA) */}
        <div className="rounded-2xl bg-paper px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-accent-soft text-accent-soft-ink flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-ink tabular-nums">
                {t('quests.freezeTitle')} · {t('quests.freezeReady', { count: data.streakFreezes })} ({data.streakFreezes}/3)
              </p>
              <p className="text-[11px] text-muted tabular-nums">
                {freezeNotice
                  ? t('quests.freezeApplied')
                  : t('quests.freezeNext', { xp: stats.nextFreezeXpRemaining })}
              </p>
            </div>
          </div>

          {stats.canFreezeYesterday && (
            <button
              type="button"
              onClick={handleUseFreeze}
              className="btn-meadow inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold min-h-[38px] shrink-0"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{t('quests.freezeRescueCta')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Achievements / Badges Grid */}
      <div className="lg:col-span-5 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-accent" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-ink">{t('quests.badgesTitle')}</h2>
          </div>
          <span className="font-mono text-xs font-bold text-accent tabular-nums">
            {earnedBadgesCount} / {stats.badges.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {stats.badges.map((b) => {
            const copy = BADGE_COPY[b.id];
            const pct = Math.min(100, Math.round((b.progress / b.target) * 100));
            return (
              <div
                key={b.id}
                className={`rounded-2xl p-3 space-y-2 transition-colors ${
                  b.achieved
                    ? 'border border-accent/40 bg-accent-soft/35'
                    : 'bg-paper/85 opacity-85'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      b.achieved ? 'bg-accent-soft' : 'bg-paper-2'
                    }`}
                  >
                    {renderBadgeIcon(b.icon, b.achieved)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-muted tabular-nums">
                    {b.achieved && <Check className="w-3 h-3 text-accent" aria-hidden="true" />}
                    <span>{b.progress}/{b.target}</span>
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-ink leading-tight">
                    {copy ? t(copy.title) : b.id}
                  </p>
                  <p className="text-[11px] text-muted leading-snug mt-0.5 line-clamp-2">
                    {copy ? t(copy.desc) : ''}
                  </p>
                </div>
                <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      b.achieved ? 'bg-accent' : 'bg-muted/45'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
