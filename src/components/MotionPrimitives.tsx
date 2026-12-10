import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
} from 'motion/react';

/**
 * IWLE Shared Motion Primitives
 * Strictly GPU-composited transforms & opacity · Zero React-per-frame re-renders · Reduced-motion safe
 */

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Native iOS/Android sheet & screen-push deceleration curve */
export const NATIVE_SHEET_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

/** Native screen-push spring — crisp launch with liquid asymptotic settle, zero wobble */
export const NATIVE_SPRING = {
  type: 'spring' as const,
  stiffness: 520,
  damping: 40,
  mass: 0.72,
  restDelta: 0.5,
  restSpeed: 2,
};

/** Native bottom sheet & side drawer spring (matches UIKit damped sheet physics) */
export const SHEET_SPRING = {
  type: 'spring' as const,
  stiffness: 480,
  damping: 40,
  mass: 0.78,
  restDelta: 0.5,
  restSpeed: 2,
};

export const SNAPPY_SPRING = {
  type: 'spring' as const,
  stiffness: 560,
  damping: 36,
  mass: 0.62,
  restDelta: 0.5,
  restSpeed: 2,
};

export const GENTLE_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.75,
  restDelta: 0.5,
  restSpeed: 2,
};

export const TAB_SPRING = {
  type: 'spring' as const,
  stiffness: 540,
  damping: 38,
  mass: 0.65,
  restDelta: 0.5,
  restSpeed: 2,
};

/**
 * Reactive viewport breakpoint hook (< 640px = Tailwind `sm`).
 * Ensures bottom sheets slide vertically on mobile and drawers/modals animate accurately on desktop.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isMobile;
}

/**
 * Lock background page scroll while a modal or drawer is open,
 * dynamically compensating scrollbar width so the page never widens or shifts horizontally.
 */
let scrollLockCount = 0;
let savedBodyOverflow = '';
let savedHtmlOverflow = '';
let savedBodyPaddingRight = '';

export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked || typeof document === 'undefined' || typeof window === 'undefined') return;

    if (scrollLockCount === 0) {
      const beforeGap = window.innerWidth - document.documentElement.clientWidth;
      savedBodyOverflow = document.body.style.overflow;
      savedHtmlOverflow = document.documentElement.style.overflow;
      savedBodyPaddingRight = document.body.style.paddingRight;

      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      const afterGap = window.innerWidth - document.documentElement.clientWidth;
      const delta = beforeGap - afterGap;
      if (delta > 0) {
        const computedPad = parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
        document.body.style.paddingRight = `${computedPad + delta}px`;
      }
    }
    scrollLockCount += 1;

    return () => {
      scrollLockCount = Math.max(0, scrollLockCount - 1);
      if (scrollLockCount === 0) {
        document.documentElement.style.overflow = savedHtmlOverflow;
        document.body.style.overflow = savedBodyOverflow;
        document.body.style.paddingRight = savedBodyPaddingRight;
      }
    };
  }, [locked]);
}

/**
 * Smooth spring-interpolated numeric counter that updates DOM text directly
 * (zero React re-renders per animation frame -> 60fps locked).
 */
export const AnimatedNumber: React.FC<{
  value: number;
  format?: (val: number) => string;
  className?: string;
}> = ({ value, format, className }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const formatRef = useRef(format);
  formatRef.current = format;

  const motionVal = useMotionValue(value);
  const springVal = useSpring(motionVal, {
    stiffness: 260,
    damping: 30,
    mass: 0.65,
    restDelta: 0.5,
  });

  useEffect(() => {
    motionVal.set(value);
  }, [value, motionVal]);

  useEffect(() => {
    const write = (v: number) => {
      if (!spanRef.current) return;
      const rounded = Math.round(v);
      spanRef.current.textContent = formatRef.current
        ? formatRef.current(rounded)
        : rounded.toLocaleString();
    };
    write(springVal.get());
    return springVal.on('change', write);
  }, [springVal]);

  return (
    <span ref={spanRef} className={`tabular-nums ${className ?? ''}`}>
      {format ? format(value) : value.toLocaleString()}
    </span>
  );
};

/**
 * Lightweight staggered entrance container for compact card groups.
 */
export const StaggerList: React.FC<
  HTMLMotionProps<'div'> & {
    stagger?: number;
    delay?: number;
  }
> = ({ stagger = 0.012, delay = 0, children, ...rest }) => (
  <motion.div
    initial="hidden"
    animate="show"
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: stagger,
          delayChildren: delay,
        },
      },
    }}
    {...rest}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<HTMLMotionProps<'div'>> = ({ children, ...rest }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0.01, y: 4 },
      show: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.14,
          ease: NATIVE_SHEET_EASE,
        },
      },
    }}
    {...rest}
  >
    {children}
  </motion.div>
);

/**
 * Smooth GPU-accelerated horizontal progress bar (transform: scaleX only).
 */
export const AnimatedProgressFill: React.FC<{
  percent: number;
  className?: string;
  sheen?: boolean;
}> = ({ percent, className = 'bg-accent', sheen = false }) => {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: clamped / 100 }}
      transition={{ duration: 0.28, ease: NATIVE_SHEET_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`h-full w-full rounded-full relative overflow-hidden ${className}`}
    >
      {sheen && clamped > 6 && (
        <span aria-hidden="true" className="progress-sheen absolute inset-0 pointer-events-none" />
      )}
    </motion.div>
  );
};

/**
 * Smooth CSS-Grid disclosure panel — avoids expensive JS `height: auto` measurement thrash.
 */
export const CollapsePanel: React.FC<{
  open: boolean;
  children: React.ReactNode;
  className?: string;
}> = ({ open, children, className }) => (
  <AnimatePresence initial={false}>
    {open && (
      <motion.div
        initial={{ opacity: 0, gridTemplateRows: '0fr' }}
        animate={{ opacity: 1, gridTemplateRows: '1fr' }}
        exit={{ opacity: 0, gridTemplateRows: '0fr' }}
        transition={{ duration: 0.16, ease: NATIVE_SHEET_EASE }}
        className={`grid ${className ?? ''}`}
      >
        <div className="overflow-hidden min-h-0">{children}</div>
      </motion.div>
    )}
  </AnimatePresence>
);

/**
 * Animated 3-bar audio equalizer for TTS / Shadowing / Dictation playback states.
 */
export const AudioWaveBars: React.FC<{ active?: boolean; className?: string }> = ({
  active = true,
  className = '',
}) => (
  <span
    aria-hidden="true"
    className={`inline-flex items-end gap-[2.5px] h-3.5 ${className}`}
  >
    <span
      className={`w-[2.5px] rounded-full bg-current ${
        active ? 'eq-bar-1' : 'h-1.5 opacity-60'
      }`}
    />
    <span
      className={`w-[2.5px] rounded-full bg-current ${
        active ? 'eq-bar-2' : 'h-2.5 opacity-60'
      }`}
    />
    <span
      className={`w-[2.5px] rounded-full bg-current ${
        active ? 'eq-bar-3' : 'h-1.5 opacity-60'
      }`}
    />
  </span>
);

/**
 * Tasteful, restrained accent ring pulse for completed quizzes, streaks, and milestones.
 */
export const CelebrationBurst: React.FC<{ active: boolean; className?: string }> = ({
  active,
  className = '',
}) => (
  <AnimatePresence>
    {active && (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible ${className}`}
      >
        <motion.span
          initial={{ opacity: 0.45, scale: 0.6 }}
          animate={{ opacity: 0, scale: 1.75 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="w-10 h-10 rounded-full border border-accent/65"
        />
      </div>
    )}
  </AnimatePresence>
);
