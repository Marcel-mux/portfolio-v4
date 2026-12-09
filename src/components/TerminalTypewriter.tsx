import React, { useCallback, useEffect, useRef, useState } from 'react';

interface TerminalTypewriterProps {
  text: string;
  className?: string;
  tone?: 'dark' | 'light';
  calmFx?: boolean;
  ready?: boolean;
  replayKey?: number;
  delayMs?: number;
  charMs?: number;
  rootMargin?: string;
  replayOnReenter?: boolean;
  triggerOnHover?: boolean;
  onStep?: () => void;
}

/**
 * Clean typewriter for section kickers and telemetry readouts tuned to The Foundation cadence.
 * Uses a zero-width caret anchor so the block cursor disappears cleanly at completion with zero CLS or lingering shadow.
 */
export const TerminalTypewriter: React.FC<TerminalTypewriterProps> = ({
  text,
  className = '',
  tone = 'dark',
  calmFx = false,
  ready = true,
  replayKey = 0,
  delayMs = 150,
  charMs = 38,
  rootMargin = '0px',
  replayOnReenter = false,
  triggerOnHover = false,
  onStep,
}) => {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isStatic = calmFx || reducedMotion;

  const [count, setCount] = useState<number>(isStatic ? text.length : 0);
  const [phase, setPhase] = useState<'idle' | 'typing' | 'done'>(isStatic ? 'done' : 'idle');

  const rootRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const hasPlayedRef = useRef(false);
  const onStepRef = useRef(onStep);

  useEffect(() => {
    onStepRef.current = onStep;
  }, [onStep]);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const runTypewriter = useCallback(() => {
    clearTimer();

    const prefersReduced =
      calmFx ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (prefersReduced) {
      setCount(text.length);
      setPhase('done');
      return;
    }

    setCount(0);
    setPhase('idle');

    let idx = 0;

    const scheduleNext = () => {
      idx += 1;
      setCount(idx);

      if (onStepRef.current && text[idx - 1] !== ' ' && idx % 2 === 1) {
        onStepRef.current();
      }

      if (idx >= text.length) {
        timerRef.current = window.setTimeout(() => {
          setPhase('done');
        }, 150);
        return;
      }

      const prevCh = text[idx - 1];
      const nextCh = text[idx];
      // Brief pause after delimiters ('//' or '·') for clean typographic rhythm
      const isSeparatorPause =
        (prevCh === '/' && nextCh !== '/') || prevCh === '·';
      const variance = ((idx * 17) % 14) - 5;
      const stepDelay = isSeparatorPause ? charMs + 98 : Math.max(22, charMs + variance);

      timerRef.current = window.setTimeout(scheduleNext, stepDelay);
    };

    timerRef.current = window.setTimeout(() => {
      setPhase('typing');
      scheduleNext();
    }, delayMs);
  }, [text, calmFx, delayMs, charMs, clearTimer]);

  useEffect(() => {
    if (isStatic) {
      clearTimer();
      setCount(text.length);
      setPhase('done');
      return;
    }

    setCount(0);
    setPhase('idle');
    const node = rootRef.current;
    if (!node || !ready) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!hasPlayedRef.current) {
            hasPlayedRef.current = true;
            runTypewriter();
            if (!replayOnReenter) io.disconnect();
          }
        } else if (
          replayOnReenter &&
          hasPlayedRef.current &&
          (entry.boundingClientRect.top >= window.innerHeight ||
            entry.boundingClientRect.bottom <= 0)
        ) {
          hasPlayedRef.current = false;
        }
      },
      { threshold: 0.15, rootMargin }
    );
    io.observe(node);

    return () => {
      io.disconnect();
      clearTimer();
    };
  }, [text, isStatic, ready, rootMargin, replayOnReenter, runTypewriter, clearTimer]);

  useEffect(() => {
    if (replayKey > 0 && ready && !isStatic) {
      hasPlayedRef.current = true;
      runTypewriter();
    }
  }, [replayKey, ready, isStatic, runTypewriter]);

  const visibleText = isStatic ? text : text.slice(0, count);
  const cursorColorClass =
    tone === 'light' ? 'bg-[var(--inv-accent)]' : 'bg-[var(--azure)]';

  return (
    <span
      ref={rootRef}
      onMouseEnter={triggerOnHover ? runTypewriter : undefined}
      className={`relative inline-grid max-w-full align-baseline ${className}`}
    >
      <span className="sr-only">{text}</span>

      {/* Ghost footprint prevents horizontal shift beside adjacent SVG stamps & badges */}
      <span className="invisible col-start-1 row-start-1 select-none" aria-hidden="true">
        <span>{text}</span>
      </span>

      {/* Active typewriter readout; cursor unmounts cleanly once finished */}
      <span className="col-start-1 row-start-1" aria-hidden="true">
        <span>{visibleText}</span>
        {!isStatic && phase !== 'done' && (
          <span className="relative inline-block w-0 align-baseline">
            <span
              className={`absolute bottom-[-0.1em] left-[3px] inline-block h-[1em] w-[0.52em] ${cursorColorClass} ${
                phase === 'typing' ? 'opacity-100' : 'opacity-70'
              }`}
            />
          </span>
        )}
      </span>
    </span>
  );
};
