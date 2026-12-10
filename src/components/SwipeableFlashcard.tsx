import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { Check, RotateCcw, Volume2 } from 'lucide-react';
import type { VocabItem } from '../types';
import { speakText } from '../utils/speech';
import { AudioWaveBars, NATIVE_SHEET_EASE, NATIVE_SPRING } from './MotionPrimitives';
import { useI18n } from '../i18n';

interface SwipeableFlashcardProps {
  card: VocabItem;
  nextCard?: VocabItem;
  flipped: boolean;
  onToggleFlip: () => void;
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  accent: 'en-US' | 'en-GB';
  speechRate?: number;
}

export const SwipeableFlashcard: React.FC<SwipeableFlashcardProps> = ({
  card,
  nextCard,
  flipped,
  onToggleFlip,
  onSwipeRight,
  onSwipeLeft,
  accent,
  speechRate = 0.9,
}) => {
  const { t, levelLabel } = useI18n();
  const dragX = useMotionValue<number>(0);
  const isDraggingRef = useRef(false);
  const animControlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const resetDragTimerRef = useRef<number | null>(null);
  const [exitingDir, setExitingDir] = useState<'left' | 'right' | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Guard every derived value against non-finite numbers so CSS never sees NaN
  const cardRotate = useTransform(dragX, (latest) => {
    if (typeof latest !== 'number' || !Number.isFinite(latest)) return 0;
    return Math.max(-14, Math.min(14, latest / 22));
  });

  const rightStampOpacity = useTransform(dragX, (latest) => {
    if (typeof latest !== 'number' || !Number.isFinite(latest) || latest <= 24) return 0;
    return Math.min(1, (latest - 24) / 85);
  });

  const leftStampOpacity = useTransform(dragX, (latest) => {
    if (typeof latest !== 'number' || !Number.isFinite(latest) || latest >= -24) return 0;
    return Math.min(1, (-latest - 24) / 85);
  });

  const nextCardScale = useTransform(dragX, (latest) => {
    if (typeof latest !== 'number' || !Number.isFinite(latest)) return 0.955;
    const progress = Math.min(1, Math.abs(latest) / 160);
    return 0.955 + progress * 0.045;
  });

  const nextCardOpacity = useTransform(dragX, (latest) => {
    if (typeof latest !== 'number' || !Number.isFinite(latest)) return 0.55;
    const progress = Math.min(1, Math.abs(latest) / 160);
    return 0.55 + progress * 0.4;
  });

  useEffect(() => {
    animControlsRef.current?.stop();
    if (resetDragTimerRef.current !== null) {
      window.clearTimeout(resetDragTimerRef.current);
      resetDragTimerRef.current = null;
    }
    dragX.set(0);
    setExitingDir(null);
    setIsSpeaking(false);
    isDraggingRef.current = false;

    return () => {
      animControlsRef.current?.stop();
      if (resetDragTimerRef.current !== null) {
        window.clearTimeout(resetDragTimerRef.current);
        resetDragTimerRef.current = null;
      }
    };
  }, [card.id, dragX]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipedRight = info.offset.x > 95 || info.velocity.x > 420;
    const swipedLeft = info.offset.x < -95 || info.velocity.x < -420;

    animControlsRef.current?.stop();

    if (swipedRight) {
      setExitingDir('right');
      animControlsRef.current = animate(dragX, 460, {
        duration: 0.2,
        ease: NATIVE_SHEET_EASE,
        onComplete: () => {
          onSwipeRight();
        },
      });
      return;
    }

    if (swipedLeft) {
      setExitingDir('left');
      animControlsRef.current = animate(dragX, -460, {
        duration: 0.2,
        ease: NATIVE_SHEET_EASE,
        onComplete: () => {
          onSwipeLeft();
        },
      });
      return;
    }

    // Spring cleanly back to center
    animControlsRef.current = animate(dragX, 0, NATIVE_SPRING);
    resetDragTimerRef.current = window.setTimeout(() => {
      isDraggingRef.current = false;
      resetDragTimerRef.current = null;
    }, 60);
  };

  return (
    <div className="relative select-none">
      {/* Subtle Stacked Preview of Next Card Underneath */}
      {nextCard && nextCard.id !== card.id && (
        <motion.div
          aria-hidden="true"
          style={{
            scale: nextCardScale,
            opacity: nextCardOpacity,
            transformOrigin: 'center bottom',
          }}
          className="pointer-events-none absolute inset-x-4 top-3.5 -bottom-1.5 rounded-2xl border border-rule/80 bg-paper-3/65 p-7 sm:p-11 flex flex-col justify-center items-center text-center"
        >
          <span className="eyebrow-label text-muted mb-2">
            {t('vocab.nextUp')}
          </span>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-ink/40">
            {nextCard.word}
          </p>
        </motion.div>
      )}

      {/* Draggable Top 3D Flashcard */}
      <div className="perspective-1200 relative z-10">
        <motion.div
          key={card.id}
          initial={{ opacity: 0.85, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={NATIVE_SPRING}
          drag={exitingDir ? false : 'x'}
          dragElastic={0.85}
          dragSnapToOrigin={false}
          onDragStart={() => {
            isDraggingRef.current = true;
          }}
          onDragEnd={handleDragEnd}
          style={{
            x: dragX,
            rotate: cardRotate,
            willChange: 'transform',
            touchAction: 'pan-y',
          }}
          className="relative cursor-grab active:cursor-grabbing"
        >
          {/* Live Swipe Stamp Overlays (Mastered / Review Again) */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: rightStampOpacity }}
            className="pointer-events-none absolute top-5 left-5 z-30 inline-flex items-center gap-1.5 rounded-xl border-2 border-ok bg-ok-soft px-3.5 py-1.5 text-xs font-bold text-ok-ink shadow-sm -rotate-6"
          >
            <Check className="w-4 h-4 stroke-[2.8]" />
            <span>{t('vocab.swipeMastered')}</span>
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ opacity: leftStampOpacity }}
            className="pointer-events-none absolute top-5 right-5 z-30 inline-flex items-center gap-1.5 rounded-xl border-2 border-warn bg-warn-soft px-3.5 py-1.5 text-xs font-bold text-warn-ink shadow-sm rotate-6"
          >
            <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{t('vocab.swipeAgain')}</span>
          </motion.div>

          {/* 3D Flipping Container */}
          <motion.div
            role="button"
            tabIndex={0}
            onClick={() => {
              if (isDraggingRef.current || exitingDir) return;
              onToggleFlip();
            }}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                onToggleFlip();
              }
            }}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.28, ease: NATIVE_SHEET_EASE }}
            style={{ willChange: 'transform' }}
            className="no-press preserve-3d grid w-full cursor-pointer"
          >
            {/* FRONT FACE */}
            <div className="backface-hidden col-start-1 row-start-1 relative min-h-[360px] overflow-hidden surface-float rounded-2xl border border-rule bg-paper-2 p-6 sm:p-10 flex flex-col justify-between hover:border-accent/55 transition-colors">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-rule-2">
                <span className="font-mono text-xs text-muted truncate capitalize">
                  {levelLabel(card.level)} · {card.category} · {card.pos}
                </span>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsSpeaking(true);
                    speakText(card.word, {
                      accent,
                      rate: speechRate,
                      onEnd: () => setIsSpeaking(false),
                      onError: () => setIsSpeaking(false),
                    });
                  }}
                  aria-label="Pronounce flashcard"
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors min-h-[38px] ${
                    isSpeaking
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper text-ink hover:border-accent/60'
                  }`}
                >
                  {isSpeaking ? <AudioWaveBars active className="text-accent" /> : <Volume2 className="w-3.5 h-3.5 text-accent" />}
                  <span>{t('common.listen')}</span>
                </button>
              </div>

              <div className="my-6 text-center space-y-3">
                <h2 className="font-display text-4xl sm:text-[52px] font-semibold text-ink tracking-tight leading-[1.08] break-words">
                  {card.word}
                </h2>
                <p className="font-mono text-sm sm:text-[15px] text-accent font-medium">
                  {card.ipa}
                </p>
                <div className="pt-4 space-y-2">
                  <div className="w-10 h-px bg-rule mx-auto" aria-hidden="true" />
                  <p className="text-xs text-muted">{t('vocab.tapToFlip')}</p>
                </div>
              </div>

              <div className="text-center font-mono text-[11px] text-muted pt-3 border-t border-rule-2">
                {t('vocab.swipeHint')}
              </div>
            </div>

            {/* BACK FACE */}
            <div
              style={{ transform: 'rotateY(180deg)' }}
              className="backface-hidden col-start-1 row-start-1 relative min-h-[360px] overflow-hidden surface-float rounded-2xl border border-accent/45 bg-paper-2 p-6 sm:p-10 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-rule-2">
                <span className="font-mono text-xs font-semibold text-accent truncate">
                  {card.word} · {card.ipa}
                </span>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsSpeaking(true);
                    speakText(`${card.word}. ${card.example}`, {
                      accent,
                      rate: speechRate,
                      onEnd: () => setIsSpeaking(false),
                      onError: () => setIsSpeaking(false),
                    });
                  }}
                  aria-label="Pronounce example"
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors min-h-[38px] ${
                    isSpeaking
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper text-ink hover:border-accent/60'
                  }`}
                >
                  {isSpeaking ? <AudioWaveBars active className="text-accent" /> : <Volume2 className="w-3.5 h-3.5 text-accent" />}
                  <span>{t('common.listen')}</span>
                </button>
              </div>

              <div className="my-4 space-y-4 text-left max-w-lg mx-auto w-full">
                <p className="text-base sm:text-lg font-medium text-ink leading-relaxed">
                  {card.definition}
                </p>
                <blockquote className="font-display italic text-[15px] sm:text-base text-ink-2 leading-relaxed pl-3.5 border-l-2 border-accent/55">
                  “{card.example}”
                </blockquote>
              </div>

              <div className="text-center font-mono text-[11px] text-muted pt-3 border-t border-rule-2">
                {t('vocab.swipeHint')}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
