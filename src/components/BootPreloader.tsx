import React, { useCallback, useEffect, useState } from 'react';
import { FoundationCipherSVG, KleinSigilTile, YReticles } from './SacredVectors';

interface BootPreloaderProps {
  calmFx: boolean;
  onEnter: (withAudio: boolean) => void;
}

const BOOT_PHASES = [
  'INITIALIZING SUBSTRATE // NODE.IKN',
  'COMPILING ORBITAL ECLIPSE SHADER',
  'LINKING 6-NODE ZERO-TRUST MESH',
  'FOUNDATION PROTOCOL // READY',
];

/**
 * Opening Title & Loading Sequence ("THE FOUNDATION")
 * Matches the site's core triadic identity:
 * Abyssal Obsidian (#04060C) + Stark White (#FFFFFF) + International Klein Blue (#1B42FF)
 * Inspired directly by Frames 125356, 125400, 125319 & 125040.
 */
export const BootPreloader: React.FC<BootPreloaderProps> = ({ calmFx, onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [invertBeat, setInvertBeat] = useState(false);
  const [exiting, setExiting] = useState(false);

  // Lock page scroll while preloader is visible
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Crisp 1.15s ignition curve + 150ms Frame-125319 negative invert beat at ~72%
  useEffect(() => {
    const start = performance.now();
    const duration = calmFx ? 650 : 1150;
    let raf = 0;
    let flashed = false;
    let flashTimer = 0;

    const tick = (now: number) => {
      const linear = Math.min(1, (now - start) / duration);
      // Smooth architectural ease-out
      const eased = 1 - Math.pow(1 - linear, 2.4);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (!calmFx && !flashed && pct >= 72) {
        flashed = true;
        setInvertBeat(true);
        flashTimer = window.setTimeout(() => setInvertBeat(false), 155);
      }

      if (linear < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(flashTimer);
    };
  }, [calmFx]);

  const handleExit = useCallback(
    (withAudio: boolean) => {
      if (exiting) return;
      setExiting(true);
      onEnter(withAudio);
    },
    [exiting, onEnter]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleExit(false);
      if (e.key === 'Enter') handleExit(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleExit]);

  const ready = progress >= 100;
  const phaseIdx = progress < 30 ? 0 : progress < 65 ? 1 : progress < 96 ? 2 : 3;
  const ringCircumference = 2 * Math.PI * 66;
  const ringOffset = ringCircumference * (1 - progress / 100);
  const satAngleRad = (-90 + (progress / 100) * 315) * (Math.PI / 180);
  const satX = 120 + Math.cos(satAngleRad) * 92;
  const satY = 120 + Math.sin(satAngleRad) * 92;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Initialize The Foundation portfolio"
      className={`fixed inset-0 z-[90] flex flex-col justify-between overflow-hidden px-5 py-6 transition-all duration-200 sm:px-10 sm:py-8 ${
        invertBeat
          ? 'bg-[#F4F6FA] text-[#04060C]'
          : 'bg-[var(--void)] text-[var(--alabaster)]'
      } ${exiting ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      {/* Subtle Bayer Cobalt Dither Grid + Diagonal CAD Projection Rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: invertBeat
            ? 'radial-gradient(rgba(4,6,12,0.16) 1px, transparent 1px)'
            : 'radial-gradient(circle at 50% 44%, rgba(27,66,255,0.28) 0%, rgba(13,32,138,0.1) 28%, transparent 58%), radial-gradient(rgba(27,66,255,0.18) 1px, transparent 1px), repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px)',
          backgroundSize: invertBeat ? '8px 8px' : '100% 100%, 10px 10px, 100% 3px',
        }}
      />

      {/* Hairline Diagonal Sacred Rays */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
      >
        <line
          x1="0"
          y1="720"
          x2="1200"
          y2="90"
          stroke={invertBeat ? '#04060C' : '#FFFFFF'}
          strokeWidth="0.9"
        />
        <line
          x1="180"
          y1="0"
          x2="980"
          y2="800"
          stroke={invertBeat ? '#04060C' : '#38B6FF'}
          strokeWidth="0.8"
          strokeDasharray="4 6"
        />
      </svg>

      {/* 4-Corner Crisp Y-Viewfinder Reticles */}
      <YReticles color={invertBeat ? '#04060C' : 'rgba(255,255,255,0.72)'} />

      {/* TOP TELEMETRY BAR */}
      <div className="relative z-10 flex items-center justify-between border-b border-current/15 pb-3">
        <div className="flex items-center gap-2.5">
          <KleinSigilTile variant="eclipse" size={24} />
          <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase">
            FOUNDATION // BOOT.SEQ
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase opacity-75">
          IKN · 0.9714°S 116.7056°E
        </span>
      </div>

      {/* CENTERPIECE: ORBITAL ECLIPSE & PIERCING MONOLITH BLADE (Frames 125356 & 125400) */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div className="relative flex h-[210px] w-[210px] items-center justify-center sm:h-[250px] sm:w-[250px]">
          <svg
            viewBox="0 0 240 240"
            fill="none"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="boot-blade" x1="120" y1="12" x2="120" y2="228" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={invertBeat ? '#04060C' : '#FFFFFF'} />
                <stop offset="35%" stopColor={invertBeat ? '#04060C' : '#38B6FF'} />
                <stop offset="72%" stopColor={invertBeat ? '#1B42FF' : '#1B42FF'} />
                <stop offset="100%" stopColor={invertBeat ? '#04060C' : '#080C17'} />
              </linearGradient>
              <filter id="boot-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer dashed orbital track */}
            <circle
              cx="120"
              cy="120"
              r="92"
              stroke={invertBeat ? 'rgba(4,6,12,0.35)' : 'rgba(242,244,248,0.28)'}
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            {/* Cobalt plasma corona behind eclipse ring */}
            <circle
              cx="120"
              cy="120"
              r="66"
              stroke={invertBeat ? '#04060C' : '#1B42FF'}
              strokeWidth="8"
              opacity={invertBeat ? 0.45 : 0.55}
              filter={invertBeat ? undefined : 'url(#boot-glow)'}
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 120 120)"
            />

            {/* Thick Stark White Eclipse Ring drawing 0% -> 100% */}
            <circle
              cx="120"
              cy="120"
              r="66"
              stroke={invertBeat ? '#04060C' : '#FFFFFF'}
              strokeWidth="3.5"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 120 120)"
            />

            {/* Orbiting White Satellite Moon (Frame 125400) */}
            <line
              x1="120"
              y1="120"
              x2={satX}
              y2={satY}
              stroke={invertBeat ? 'rgba(4,6,12,0.3)' : 'rgba(255,255,255,0.28)'}
              strokeWidth="0.9"
            />
            <circle
              cx={satX}
              cy={satY}
              r="8"
              fill={invertBeat ? '#04060C' : '#FFFFFF'}
            />

            {/* Vertical Incandescent Monolith Blade piercing through Eclipse */}
            <g
              style={{
                transformOrigin: '120px 120px',
                transform: `scaleY(${Math.max(0.08, progress / 100)})`,
              }}
            >
              <path
                d="M120 10 L127 120 L124 214 L120 230 L116 214 L113 120 Z"
                fill="url(#boot-blade)"
                filter={invertBeat ? undefined : 'url(#boot-glow)'}
              />
              <line
                x1="120"
                y1="18"
                x2="120"
                y2="218"
                stroke={invertBeat ? '#FFFFFF' : '#FFFFFF'}
                strokeWidth="1.2"
                opacity="0.9"
              />
            </g>

            {/* Horizontal crosshair axis */}
            <line
              x1="12"
              y1="120"
              x2="228"
              y2="120"
              stroke={invertBeat ? 'rgba(4,6,12,0.24)' : 'rgba(242,244,248,0.2)'}
              strokeWidth="0.8"
            />
          </svg>

          {/* Center Numeric Percentage Lock */}
          <span
            className={`font-mono-tech absolute -bottom-2 border px-2.5 py-0.5 text-[11px] tracking-[0.2em] ${
              invertBeat
                ? 'border-[#04060C] bg-[#04060C] text-[#FFFFFF]'
                : 'border-[var(--cobalt)] bg-[var(--void)] text-[var(--stark)]'
            }`}
          >
            {String(progress).padStart(3, '0')}%
          </span>
        </div>

        {/* Foundation Cipher + Monumental Title */}
        <div className="mt-7 flex flex-col items-center">
          <FoundationCipherSVG
            text="FOUNDATION"
            height={17}
            className={invertBeat ? 'text-[#04060C]' : 'text-[var(--stark)]'}
          />

          <p
            className={`font-display glitch-title mt-3 text-2xl font-bold tracking-[-0.03em] uppercase sm:text-3xl ${
              invertBeat ? 'text-[#04060C]' : 'text-[var(--stark)]'
            }`}
            data-text="MARCELINO TURANGAN"
          >
            MARCELINO TURANGAN
          </p>

          <p
            className={`font-mono-tech mt-2 text-[10px] tracking-[0.18em] uppercase ${
              invertBeat ? 'text-[#1B42FF]' : 'text-[var(--azure)]'
            }`}
          >
            {BOOT_PHASES[phaseIdx]}
          </p>

          {/* Razor-thin Hairline Cobalt Progress Track */}
          <div
            className={`mt-3 h-[2px] w-64 overflow-hidden sm:w-80 ${
              invertBeat ? 'bg-[#04060C]/15' : 'bg-white/15'
            }`}
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-[var(--cobalt)] to-[var(--azure)] transition-transform duration-75"
              style={{ transform: `scaleX(${Math.max(0.02, progress / 100)})` }}
            />
          </div>

          <p
            className={`font-serif-cinema mt-4 max-w-md text-base italic sm:text-xl ${
              invertBeat ? 'text-[#04060C]/85' : 'text-[var(--silver)]'
            }`}
          >
            “We shall be the foundation so every system runs without sleep.”
          </p>

          {/* Entry Gate Actions (Immediate — never traps impatient users!) */}
          <div
            className={`mt-6 flex flex-wrap items-center justify-center gap-3 transition-opacity duration-300 ${
              ready ? 'opacity-100' : 'opacity-85'
            }`}
          >
            <button
              type="button"
              onClick={() => handleExit(true)}
              className={invertBeat ? 'btn-foundation btn-foundation-dark' : 'btn-foundation'}
            >
              <span>Initialize With Audio</span>
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              onClick={() => handleExit(false)}
              className={`btn-foundation ${
                invertBeat
                  ? '!border-[#04060C] !bg-transparent !text-[#04060C]'
                  : 'btn-foundation-ghost'
              }`}
            >
              <span>Enter Silent</span>
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM SYSTEM SPEC BAR */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-current/15 pt-3 font-mono-tech text-[9.5px] tracking-[0.16em] uppercase opacity-70">
        <span>RAW WEBGL2 GLSL · D-PHRYGIAN AUDIO</span>
        <span>[ENTER] AUDIO · [ESC] SILENT</span>
      </div>
    </div>
  );
};
