import React, { useCallback, useEffect, useRef, useState } from 'react';

interface BootPreloaderProps {
  calmFx: boolean;
  onEnter: () => void;
}

/**
 * Minimalist opening loader displayed cleanly on initial entry and page refresh.
 */
export const BootPreloader: React.FC<BootPreloaderProps> = ({ calmFx, onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const exitingRef = useRef(false);
  const exitTimerRef = useRef<number>(0);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const start = performance.now();
    const duration = calmFx ? 400 : 750;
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
  }, [calmFx]);

  const handleExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      onEnter();
    }, calmFx ? 120 : 220);
  }, [calmFx, onEnter]);

  useEffect(() => {
    return () => window.clearTimeout(exitTimerRef.current);
  }, []);

  useEffect(() => {
    if (progress < 100) return;
    const t = window.setTimeout(handleExit, 120);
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

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Loading portfolio"
      onClick={handleExit}
      className={`fixed inset-0 z-[90] flex cursor-pointer items-center justify-center bg-[#04060C] px-6 text-[var(--alabaster)] transition-opacity duration-200 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(27,66,255,0.12) 0%, rgba(4,6,12,0) 55%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Clean minimal orbital ring + hairline monolith mark */}
        <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14" aria-hidden="true">
          <circle cx="32" cy="32" r={radius} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <circle
            cx="32"
            cy="32"
            r={radius}
            stroke="#38B6FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 32 32)"
          />
          <path d="M32 15 L34.5 32 L32 49 L29.5 32 Z" fill="#FFFFFF" opacity="0.9" />
        </svg>

        <span className="font-mono-tech mt-6 text-[9.5px] tracking-[0.28em] text-[var(--azure)] uppercase">
          THE FOUNDATION
        </span>

        <p className="font-endfield mt-2 text-[clamp(18px,4.4vw,26px)] leading-none font-bold tracking-[-0.015em] text-[var(--stark)] uppercase">
          MARCELINO TURANGAN
        </p>

        {/* Single slim progress hairline + percentage */}
        <div className="mt-5 flex items-center gap-3">
          <div className="h-[2px] w-40 overflow-hidden bg-white/12 sm:w-48">
            <div
              className="h-full origin-left bg-gradient-to-r from-[var(--cobalt)] to-[var(--azure)] transition-transform duration-75"
              style={{ transform: `scaleX(${Math.max(0.02, progress / 100)})` }}
            />
          </div>
          <span className="font-mono-tech w-9 text-right text-[10px] tracking-[0.14em] text-[var(--mist)] tabular-nums">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
};
