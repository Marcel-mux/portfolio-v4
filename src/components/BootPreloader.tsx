import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { ThemeVariant } from './CinemaFrame';
import { MuxBrandLogo, YReticles } from './SacredVectors';

interface BootPreloaderProps {
  calmFx: boolean;
  theme?: ThemeVariant;
  onExitStart?: () => void;
  onEnter: () => void;
}

const CURTAIN_SLICES = [
  { top: '0%', delay: '35ms', duration: '155ms', dx1: '22px', dx2: '-30px' },
  { top: '20%', delay: '105ms', duration: '175ms', dx1: '-18px', dx2: '28px' },
  { top: '40%', delay: '175ms', duration: '215ms', dx1: '-22px', dx2: '34px' },
  { top: '60%', delay: '65ms', duration: '170ms', dx1: '-26px', dx2: '32px' },
  { top: '80%', delay: '135ms', duration: '185ms', dx1: '24px', dx2: '-20px' },
] as const;

const GLITCH_TEAR_BARS = [
  {
    top: '14%',
    left: '0%',
    width: '100%',
    height: '2px',
    bg: 'rgba(0, 229, 255, 0.88)',
    delay: '20ms',
    duration: '180ms',
    dx: '-16px',
    dx2: '22px',
    blend: 'screen' as const,
  },
  {
    top: '31%',
    left: '8%',
    width: '44%',
    height: '8px',
    bg: 'rgba(27, 66, 255, 0.84)',
    delay: '75ms',
    duration: '190ms',
    dx: '26px',
    dx2: '-36px',
    blend: 'normal' as const,
  },
  {
    top: '49%',
    left: '0%',
    width: '100%',
    height: '3px',
    bg: 'rgba(255, 255, 255, 0.94)',
    delay: '135ms',
    duration: '210ms',
    dx: '-24px',
    dx2: '30px',
    blend: 'normal' as const,
  },
  {
    top: '53%',
    left: '0%',
    width: '100%',
    height: '2px',
    bg: 'rgba(232, 56, 245, 0.86)',
    delay: '145ms',
    duration: '210ms',
    dx: '20px',
    dx2: '-28px',
    blend: 'screen' as const,
  },
  {
    top: '68%',
    left: '46%',
    width: '48%',
    height: '10px',
    bg: 'rgba(255, 255, 255, 0.85)',
    delay: '95ms',
    duration: '195ms',
    dx: '-28px',
    dx2: '22px',
    blend: 'difference' as const,
  },
  {
    top: '84%',
    left: '14%',
    width: '62%',
    height: '3px',
    bg: 'rgba(56, 182, 255, 0.85)',
    delay: '185ms',
    duration: '190ms',
    dx: '18px',
    dx2: '-24px',
    blend: 'screen' as const,
  },
] as const;

/**
 * Minimalist opening loader that fractures via synchronized PV glitch slices into Act I.
 */
export const BootPreloader: React.FC<BootPreloaderProps> = ({
  calmFx,
  theme = 'foundation',
  onExitStart,
  onEnter,
}) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const exitingRef = useRef(false);
  const exitTimerRef = useRef<number>(0);
  const onExitStartRef = useRef(onExitStart);
  const onEnterRef = useRef(onEnter);

  onExitStartRef.current = onExitStart;
  onEnterRef.current = onEnter;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const skipGlitch = calmFx || prefersReducedMotion;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const start = performance.now();
    const duration = skipGlitch ? 400 : 750;
    let raf = 0;

    const tick = (now: number) => {
      const linear = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - linear, 2.2);
      setProgress(Math.round(eased * 100));
      if (linear < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [skipGlitch]);

  const handleExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setProgress(100);
    setExiting(true);
    onExitStartRef.current?.();
    exitTimerRef.current = window.setTimeout(() => {
      onEnterRef.current();
    }, skipGlitch ? 140 : 420);
  }, [skipGlitch]);

  useEffect(() => {
    return () => window.clearTimeout(exitTimerRef.current);
  }, []);

  useEffect(() => {
    if (progress < 100) return;
    const t = window.setTimeout(handleExit, 90);
    return () => window.clearTimeout(t);
  }, [progress, handleExit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        handleExit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleExit]);

  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress / 100);
  const glitchExiting = exiting && !skipGlitch;

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Loading portfolio"
        onClick={handleExit}
        className={`fixed inset-0 z-[80] flex items-center justify-center overflow-hidden px-6 text-[var(--alabaster)] ${
          glitchExiting
            ? 'pointer-events-none bg-transparent'
            : `cursor-pointer bg-[var(--void)] transition-opacity duration-150 ${
                exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`
        }`}
      >
        {/* Staggered horizontal scan-slices that tear open to reveal the live Hero & WebGL */}
        {glitchExiting && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {CURTAIN_SLICES.map((slice, idx) => (
              <div
                key={idx}
                className="boot-curtain-slice absolute inset-x-0 bg-[var(--void)]"
                style={
                  {
                    top: slice.top,
                    height: 'calc(20% + 1px)',
                    animationDuration: slice.duration,
                    animationDelay: slice.delay,
                    '--slice-dx1': slice.dx1,
                    '--slice-dx2': slice.dx2,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}

        {/* Ambient cobalt core glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-100 ${
            glitchExiting ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 48%, var(--cobalt-soft) 0%, transparent 55%)',
          }}
        />

        {/* Subtle 4-corner Y-reticles while loading, hidden once slices tear open */}
        {!glitchExiting && (
          <YReticles color="var(--line-dark)" />
        )}

        <div
          className={`relative z-10 flex flex-col items-center text-center ${
            glitchExiting ? 'boot-core-glitch' : ''
          }`}
        >
          {/* Circular progress ring framing the lightweight MT brand monogram */}
          <div
            className={`relative flex h-20 w-20 items-center justify-center ${
              glitchExiting ? 'scale-105' : ''
            }`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" fill="none" className="absolute inset-0 h-full w-full">
              <circle cx="40" cy="40" r={radius} stroke="var(--line-dark)" strokeWidth="1.5" />
              <circle
                cx="40"
                cy="40"
                r={radius}
                stroke={glitchExiting ? 'var(--rgb-c)' : 'var(--azure)'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 40 40)"
              />
            </svg>
            <MuxBrandLogo size={38} className="relative z-10" />
          </div>

          <span
            className={`font-mono-tech mt-6 text-[9.5px] tracking-[0.28em] uppercase ${
              glitchExiting ? 'text-[var(--rgb-c)]' : 'text-[var(--azure)]'
            }`}
          >
            {glitchExiting ? 'SIGNAL // BREACH' : theme === 'cybernetic' ? 'ENFIELD 2.0' : 'THE FOUNDATION'}
          </span>

          <p
            data-text="MARCELINO TURANGAN"
            className={`font-endfield mt-2 text-[clamp(18px,4.4vw,26px)] leading-none font-bold tracking-[-0.015em] text-[var(--stark)] uppercase ${
              glitchExiting ? 'glitch-title boot-title-glitch-fast' : ''
            }`}
          >
            MARCELINO TURANGAN
          </p>

          {/* Single slim progress hairline + percentage / sync lock */}
          <div className="mt-5 flex items-center gap-3">
            <div className="h-[2px] w-40 overflow-hidden bg-white/12 sm:w-48">
              <div
                className={`h-full origin-left transition-transform duration-75 ${
                  glitchExiting
                    ? 'bg-[var(--stark)]'
                    : 'bg-gradient-to-r from-[var(--cobalt)] to-[var(--azure)]'
                }`}
                style={{ transform: `scaleX(${Math.max(0.02, progress / 100)})` }}
              />
            </div>
            <span
              className={`font-mono-tech w-9 text-right text-[10px] tracking-[0.14em] tabular-nums ${
                glitchExiting ? 'text-[var(--rgb-c)]' : 'text-[var(--silver)]'
              }`}
            >
              {glitchExiting ? 'SYNC' : `${String(progress).padStart(3, '0')}%`}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleExit();
            }}
            className="font-mono-tech mt-4 min-h-[44px] px-4 text-[10px] tracking-[0.16em] text-[var(--silver)] uppercase transition-colors hover:text-[var(--stark)] hover:underline"
          >
            Skip Intro [ESC]
          </button>
        </div>
      </div>

      {/* Full-viewport RGB scan-tear & redaction strips compositing across preloader + emerging page */}
      {glitchExiting && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[83] overflow-hidden"
        >
          {GLITCH_TEAR_BARS.map((bar, idx) => (
            <span
              key={idx}
              className="boot-tear-bar absolute block"
              style={
                {
                  top: bar.top,
                  left: bar.left,
                  width: bar.width,
                  height: bar.height,
                  backgroundColor: bar.bg,
                  mixBlendMode: bar.blend,
                  animationDelay: bar.delay,
                  animationDuration: bar.duration,
                  '--bar-dx': bar.dx,
                  '--bar-dx2': bar.dx2,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}
    </>
  );
};
