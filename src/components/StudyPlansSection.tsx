import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  SlidersHorizontal,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level, NavTab } from '../types';
import type { DrillType } from './ExercisesView';
import {
  STUDY_PLANS,
  getStudyPlanById,
  type PlanTaskAction,
  type RefTabId,
} from '../data/studyPlans';
import { useI18n } from '../i18n';
import { AnimatedProgressFill, CollapsePanel } from './MotionPrimitives';

interface StudyPlansSectionProps {
  store: AppStore;
  onNavigate: (tab: NavTab, presetLevel?: Level) => void;
  onJumpToPractice: (mode: DrillType, level: Level) => void;
  onJumpToReferenceTab: (tab: RefTabId) => void;
  onOpenDailyMix: () => void;
}

export const StudyPlansSection: React.FC<StudyPlansSectionProps> = ({
  store,
  onNavigate,
  onJumpToPractice,
  onJumpToReferenceTab,
  onOpenDailyMix,
}) => {
  const { lang } = useI18n();
  const isTr = lang === 'tr';
  const { data, setActiveStudyPlan, togglePlanTask } = store;

  const activePlan = useMemo(
    () => getStudyPlanById(data.activeStudyPlanId),
    [data.activeStudyPlanId]
  );

  const completedSet = useMemo(
    () => new Set(data.completedPlanTaskIds),
    [data.completedPlanTaskIds]
  );

  // Compute plan-level stats and first unfinished day
  const planStats = useMemo(() => {
    const allTasks = activePlan.days.flatMap((d) => d.tasks);
    const doneCount = allTasks.filter((t) => completedSet.has(t.id)).length;
    const pct = Math.round((doneCount / Math.max(1, allTasks.length)) * 100);
    const firstOpenDay =
      activePlan.days.find((d) => d.tasks.some((t) => !completedSet.has(t.id)))?.day ?? 1;
    return { total: allTasks.length, doneCount, pct, firstOpenDay };
  }, [activePlan, completedSet]);

  const [selectedDay, setSelectedDay] = useState<number>(planStats.firstOpenDay);
  const [showPlanPicker, setShowPlanPicker] = useState<boolean>(false);

  const activeDayObj =
    activePlan.days.find((d) => d.day === selectedDay) ?? activePlan.days[0];
  const activeDayDoneCount = activeDayObj.tasks.filter((t) => completedSet.has(t.id)).length;
  const activeDayComplete = activeDayDoneCount === activeDayObj.tasks.length;

  const handleSwitchPlan = (planId: string) => {
    setActiveStudyPlan(planId);
    const nextPlan = getStudyPlanById(planId);
    const nextOpenDay =
      nextPlan.days.find((d) => d.tasks.some((t) => !completedSet.has(t.id)))?.day ?? 1;
    setSelectedDay(nextOpenDay);
    setShowPlanPicker(false);
  };

  const handleLaunchTask = (action: PlanTaskAction) => {
    if (action.type === 'dailymix') {
      onOpenDailyMix();
      return;
    }
    if (action.type === 'grammar') {
      onNavigate('grammar', action.level);
      return;
    }
    if (action.type === 'vocabulary') {
      onNavigate('vocabulary', action.level);
      return;
    }
    if (action.type === 'shadowing') {
      onNavigate('shadowing', action.level);
      return;
    }
    if (action.type === 'reference') {
      onJumpToReferenceTab(action.tab);
      return;
    }
    if (action.type === 'practice') {
      onJumpToPractice(action.drillType, action.level);
    }
  };

  return (
    <section className="rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-5">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 eyebrow-label text-accent">
            <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isTr ? 'Hedef Odaklı Çalışma Planı' : 'Goal-Oriented Study Plan'}</span>
            <span className="text-muted">· {activePlan.targetCefr}</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">
            {isTr ? activePlan.title.tr : activePlan.title.en}
          </h2>
          <p className="text-xs sm:text-sm text-muted max-w-2xl leading-relaxed">
            {isTr ? activePlan.subtitle.tr : activePlan.subtitle.en}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs font-bold text-ink tabular-nums">
            {planStats.doneCount}/{planStats.total} · {planStats.pct}%
          </span>
          <button
            type="button"
            onClick={() => setShowPlanPicker((v) => !v)}
            aria-expanded={showPlanPicker}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors min-h-[38px] ${
              showPlanPicker
                ? 'border-accent bg-accent-soft text-accent-soft-ink'
                : 'border-rule bg-paper text-ink hover:border-accent/60'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
            <span>{isTr ? 'Planı Değiştir' : 'Switch Plan'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible 4-Track Selector */}
      <CollapsePanel open={showPlanPicker}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pb-1">
          {STUDY_PLANS.map((plan) => {
            const selected = plan.id === activePlan.id;
            const total = plan.days.reduce((sum, d) => sum + d.tasks.length, 0);
            const done = plan.days.reduce(
              (sum, d) => sum + d.tasks.filter((t) => completedSet.has(t.id)).length,
              0
            );
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => handleSwitchPlan(plan.id)}
                className={`rounded-xl border p-3.5 text-left transition-colors flex flex-col justify-between gap-2 min-h-[108px] ${
                  selected
                    ? 'border-accent bg-accent-soft/65 ring-1 ring-accent/25'
                    : 'border-rule bg-paper hover:border-accent/50'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-accent">
                      {isTr ? plan.badge.tr : plan.badge.en}
                    </span>
                    <span className="font-mono text-[11px] text-muted">{plan.targetCefr}</span>
                  </div>
                  <p className="text-sm font-bold text-ink leading-snug">
                    {isTr ? plan.title.tr : plan.title.en}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                  <span>{plan.dailyMinutes}</span>
                  <span>
                    {done}/{total}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </CollapsePanel>

      {/* Overall Progress Bar */}
      <div className="h-2 w-full rounded-full bg-paper-3 overflow-hidden">
        <AnimatedProgressFill percent={planStats.pct} className="bg-accent" />
      </div>

      {/* Day 1–7 Horizontal Step Selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {activePlan.days.map((d) => {
          const isSelected = d.day === activeDayObj.day;
          const allDone = d.tasks.every((t) => completedSet.has(t.id));
          const partialDone = d.tasks.some((t) => completedSet.has(t.id));
          return (
            <button
              key={d.day}
              type="button"
              onClick={() => setSelectedDay(d.day)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                isSelected
                  ? 'border-accent bg-accent text-accent-ink'
                  : allDone
                    ? 'border-ok/40 bg-ok-soft/60 text-ok'
                    : partialDone
                      ? 'border-accent/40 bg-accent-soft/45 text-ink'
                      : 'border-rule bg-paper text-muted hover:text-ink'
              }`}
            >
              {allDone && <Check className="w-3.5 h-3.5" />}
              <span>{isTr ? `Gün ${d.day}` : `Day ${d.day}`}</span>
            </button>
          );
        })}
      </div>

      {/* Active Day Focus + 3 Actionable Checklist Items */}
      <div className="rounded-xl border border-rule bg-paper divide-y divide-rule-2 overflow-hidden">
        <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-paper-2/40">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-accent">
              {isTr ? `GÜN ${activeDayObj.day}` : `DAY ${activeDayObj.day}`}
            </span>
            <span className="text-xs sm:text-sm font-bold text-ink">
              {isTr ? activeDayObj.focus.tr : activeDayObj.focus.en}
            </span>
          </div>
          <span className="font-mono text-xs text-muted tabular-nums">
            {activeDayDoneCount}/{activeDayObj.tasks.length} {isTr ? 'tamamlandı' : 'completed'}
          </span>
        </div>

        {activeDayObj.tasks.map((task) => {
          const done = completedSet.has(task.id);
          return (
            <div
              key={task.id}
              className="px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-paper-2/40 transition-colors"
            >
              <div className="flex items-start gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => togglePlanTask(task.id, task.xp)}
                  aria-pressed={done}
                  aria-label={isTr ? task.title.tr : task.title.en}
                  className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                    done
                      ? 'border-ok bg-ok text-white'
                      : 'border-rule bg-paper-2 text-transparent hover:border-accent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold leading-snug ${
                      done ? 'text-muted line-through' : 'text-ink'
                    }`}
                  >
                    {isTr ? task.title.tr : task.title.en}
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {isTr ? task.detail.tr : task.detail.en} · ~{task.estMin}{' '}
                    {isTr ? 'dk' : 'min'} ·{' '}
                    <span className="font-mono text-accent">+{task.xp} XP</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLaunchTask(task.action)}
                className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-bold shrink-0 transition-colors min-h-[36px] ${
                  done
                    ? 'border border-rule bg-paper-2 text-muted hover:text-ink'
                    : 'bg-accent-soft text-accent-soft-ink hover:bg-accent hover:text-accent-ink'
                }`}
              >
                <span>{done ? (isTr ? 'Tekrar' : 'Redo') : isTr ? 'Başla' : 'Start'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}

        {activeDayComplete && (
          <div className="px-4 py-3 bg-ok-soft/50 flex items-center justify-between gap-2 text-xs font-semibold text-ok">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {isTr
                ? `Gün ${activeDayObj.day} görevlerinin tamamını bitirdin!`
                : `You completed all Day ${activeDayObj.day} tasks!`}
            </span>
            {activeDayObj.day < activePlan.days.length && (
              <button
                type="button"
                onClick={() => setSelectedDay(activeDayObj.day + 1)}
                className="inline-flex items-center gap-1 underline underline-offset-4 font-semibold"
              >
                <span>{isTr ? `Gün ${activeDayObj.day + 1}’e geç` : `Move to Day ${activeDayObj.day + 1}`}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
