import React, { useCallback, useEffect, useRef, useState } from 'react';

interface TerminalTypewriterProps {
  text: string;
  className?: string;
  prompt?: string;
  tone?: 'dark' | 'light';
  calmFx?: boolean;
  ready?: boolean;
  replayKey?: number;
  delayMs?: number;
  charMs?: number;
  triggerOnHover?: boolean;
  onStep?: () => void;
}

/**
 * CLI-inspired typewriter for section kickers tuned to The Foundation cadence.
 * Reserves exact final text footprint via stacked inline-grid layers to prevent CLS.
 */
export const TerminalTypewriter: React.FC<TerminalTypewriterProps> = ({
  text,
  className = '',
  prompt = '>_',
  tone = 'dark',
  calmFx = false,
  ready = true,
  replayKey = 0,
  delayMs = 120,
  charMs = 30,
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
        setPhase('done');
        return;
      }

      const prevCh = text[idx - 1];
      const nextCh = text[idx];
      // Brief pause after terminal delimiters ('//' or '·') for authentic CLI output cadence
      const isSeparatorPause =
        (prevCh === '/' && nextCh !== '/') || prevCh === '·';
      const variance = ((idx * 17) % 14) - 5;
      const stepDelay = isSeparatorPause ? charMs + 78 : Math.max(18, charMs + variance);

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
        if (entries[0]?.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          runTypewriter();
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(node);

    return () => {
      io.disconnect();
      clearTimer();
    };
  }, [text, isStatic, ready, runTypewriter, clearTimer]);

  useEffect(() => {
    if (replayKey > 0 && ready && !isStatic) {
      hasPlayedRef.current = true;
      runTypewriter();
    }
  }, [replayKey, ready, isStatic, runTypewriter]);

  const visibleText = isStatic ? text : text.slice(0, count);
  const promptColorClass =
    tone === 'light' ? 'text-[var(--void)]/60' : 'text-[var(--stark)]/65';
  const cursorColorClass =
    tone === 'light' ? 'bg-[var(--cobalt)]' : 'bg-[var(--azure)]';

  return (
    <span
      ref={rootRef}
      onMouseEnter={triggerOnHover ? runTypewriter : undefined}
      className={`relative inline-grid max-w-full align-baseline ${className}`}
    >
      <span className="sr-only">{text}</span>

      {/* Ghost footprint prevents horizontal shift beside adjacent SVG stamps & badges */}
      <span className="invisible col-start-1 row-start-1 select-none" aria-hidden="true">
        {prompt && <span className="mr-1.5 font-semibold">{prompt}</span>}
        <span>{text}</span>
        {!isStatic && <span className="ml-[3px] inline-block w-[0.54em]" />}
      </span>

      {/* Active terminal typewriter readout */}
      <span className="col-start-1 row-start-1" aria-hidden="true">
        {prompt && (
          <span className={`mr-1.5 font-semibold select-none ${promptColorClass}`}>
            {prompt}
          </span>
        )}
        <span>{visibleText}</span>
        {!isStatic && (
          <span
            className={`ml-[3px] inline-block h-[1em] w-[0.54em] align-[-0.14em] ${cursorColorClass} ${
              phase === 'typing'
                ? 'opacity-100'
                : phase === 'done'
                  ? 'terminal-cursor-done'
                  : 'terminal-cursor-idle'
            }`}
          />
        )}
      </span>
    </span>
  );
};
