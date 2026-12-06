import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FoundationCipherSVG, KleinSigilTile, YReticles } from './SacredVectors';

interface BootPreloaderProps {
  calmFx: boolean;
  onEnter: () => void;
}

const BOOT_PHASES = [
  'INITIALIZING SUBSTRATE // NODE.IKN',
  'IGNITING SINGULARITY ECLIPSE SHADER',
  'LINKING 6-NODE ZERO-TRUST MESH',
  'FOUNDATION PROTOCOL // READY',
];

const DUST_SPECKS = [
  { x: '10%', y: '24%', size: 2.5, delay: '0s' },
  { x: '18%', y: '68%', size: 2, delay: '1.6s' },
  { x: '28%', y: '38%', size: 1.8, delay: '3.1s' },
  { x: '72%', y: '22%', size: 2.2, delay: '0.8s' },
  { x: '84%', y: '62%', size: 2.5, delay: '2.4s' },
  { x: '66%', y: '78%', size: 1.8, delay: '4.0s' },
  { x: '14%', y: '82%', size: 2.1, delay: '2.9s' },
  { x: '90%', y: '34%', size: 2, delay: '1.1s' },
];

/**
 * Opening Title & Loading Sequence ("THE FOUNDATION")
 * 100% Solid Opaque background (zero Hero bleed-through) combining both reference frames:
 * 1. Diagonal abyssal iridescent striations (indigo / violet / faint teal streaks + cosmic dust)
 * 2. Clean modern 45° chamfered architectural circuit lines + luminous flowing pulse +
 *    floating Klein-Blue sigil tiles & dotted orbital trajectory
 * 3. Continuously animated Black Hole / Orbital Eclipse Singularity emblem
 */
export const BootPreloader: React.FC<BootPreloaderProps> = ({ calmFx, onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [invertBeat, setInvertBeat] = useState(false);
  const [exiting, setExiting] = useState(false);
  const exitingRef = useRef(false);
  const exitTimerRef = useRef<number>(0);

  // Lock page scroll while preloader is visible
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Crisp 1.2s ignition curve + 155ms negative invert beat at ~72%
  useEffect(() => {
    const start = performance.now();
    const duration = calmFx ? 650 : 1200;
    let raf = 0;
    let flashed = false;
    let flashTimer = 0;

    const tick = (now: number) => {
      const linear = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - linear, 2.3);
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

  const handleExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      onEnter();
    }, calmFx ? 80 : 240);
  }, [calmFx, onEnter]);

  useEffect(() => {
    return () => {
      window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  // Auto-enter once eclipse ignition locks at 100% (no choice prompt)
  useEffect(() => {
    if (progress < 100) return;
    const t = window.setTimeout(() => {
      handleExit();
    }, 160);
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

  const ready = progress >= 100;
  const phaseIdx = progress < 30 ? 0 : progress < 65 ? 1 : progress < 96 ? 2 : 3;
  const ringCircumference = 2 * Math.PI * 66;
  const ringOffset = ringCircumference * (1 - progress / 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Initialize The Foundation portfolio"
      onClick={handleExit}
      className={`fixed inset-0 z-[90] flex cursor-pointer flex-col justify-between overflow-hidden px-5 py-6 transition-colors duration-150 sm:px-10 sm:py-8 ${
        invertBeat
          ? 'bg-[#F4F6FA] text-[#04060C]'
          : 'bg-[#04060C] text-[var(--alabaster)]'
      } ${exiting ? 'pointer-events-none opacity-0 transition-opacity duration-300' : 'opacity-100'}`}
    >
      {/* LAYER 1 (Ref 2): Solid Obsidian Void + Slow Diagonal Iridescent Cosmic Striations */}
      {!invertBeat && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[#04060C]"
        >
          <div
            className={`absolute -inset-[22%] opacity-85 ${calmFx ? '' : 'boot-strata'}`}
            style={{
              transform: 'skewX(-18deg)',
              backgroundImage: `
                linear-gradient(90deg,
                  transparent 0%,
                  rgba(24, 38, 110, 0.22) 8%,
                  rgba(92, 34, 146, 0.16) 13%,
                  transparent 20%,
                  rgba(18, 92, 118, 0.14) 29%,
                  rgba(27, 66, 255, 0.18) 36%,
                  transparent 46%,
                  rgba(86, 30, 138, 0.14) 58%,
                  rgba(22, 108, 128, 0.12) 64%,
                  transparent 74%,
                  rgba(27, 66, 255, 0.2) 84%,
                  rgba(96, 38, 152, 0.15) 90%,
                  transparent 100%
                )
              `,
            }}
          />
          {/* Deep center radial vignette keeping focus razor-clean on the Singularity logo */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(27,66,255,0.16) 0%, rgba(4,6,12,0.52) 48%, rgba(4,6,12,0.92) 100%)',
            }}
          />

          {/* Minimal drifting cosmic dust specks (Ref 2) */}
          {!calmFx &&
            DUST_SPECKS.map((d, i) => (
              <span
                key={i}
                className="boot-dust absolute rounded-full bg-white/80"
                style={{
                  left: d.x,
                  top: d.y,
                  width: d.size,
                  height: d.size,
                  animationDelay: d.delay,
                }}
              />
            ))}
        </div>
      )}

      {/* LAYER 2 (Ref 1): Clean Modern 45° Architectural Blueprint Circuit Traces + Floating Sigils */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Crisp orthogonal structural crosshairs (Ref 1) */}
        <line
          x1="460"
          y1="0"
          x2="460"
          y2="900"
          stroke={invertBeat ? 'rgba(4,6,12,0.16)' : 'rgba(242,244,248,0.12)'}
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="470"
          x2="1440"
          y2="470"
          stroke={invertBeat ? 'rgba(4,6,12,0.14)' : 'rgba(242,244,248,0.1)'}
          strokeWidth="1"
        />

        {/* Subtle luminous golden-white specular flare at axis intersection (Ref 1) */}
        {!invertBeat && (
          <g opacity="0.65">
            <circle cx="460" cy="470" r="18" fill="url(#flare-spark)" />
            <line x1="444" y1="470" x2="476" y2="470" stroke="#FFFFFF" strokeWidth="0.9" />
            <line x1="460" y1="454" x2="460" y2="486" stroke="#FFFFFF" strokeWidth="0.9" />
          </g>
        )}

        <defs>
          <radialGradient id="flare-spark" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#D4B483" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#1B42FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Top-Right 45° Chamfered Architectural Circuit Lines (Ref 1) */}
        <g stroke={invertBeat ? 'rgba(4,6,12,0.22)' : 'rgba(242,244,248,0.16)'} strokeWidth="1.4">
          <path d="M 960 0 L 820 140 L 1440 140" />
          <path d="M 1030 0 L 870 160 L 1440 160" />
          <path d="M 1180 0 L 1040 140 L 1040 280 L 1120 360 L 1440 360" />
        </g>

        {/* Bottom-Right Parallel Angular Circuit Traces (Ref 1) */}
        <g stroke={invertBeat ? 'rgba(4,6,12,0.22)' : 'rgba(242,244,248,0.14)'} strokeWidth="1.4">
          <path d="M 880 900 L 1040 740 L 1440 740" />
          <path d="M 950 900 L 1090 760 L 1440 760" />
          <path d="M 760 660 L 1060 660 L 1180 780 L 1440 780" />
        </g>

        {/* Smooth Glowing Electric Cobalt/White Light Pulse Flowing Along Circuit Lines */}
        {!calmFx && (
          <g stroke={invertBeat ? '#04060C' : '#38B6FF'} strokeWidth="1.8" opacity="0.8">
            <path
              className="boot-circuit-pulse"
              d="M 960 0 L 820 140 L 1440 140"
            />
            <path
              className="boot-circuit-pulse"
              style={{ animationDelay: '2.2s' }}
              d="M 760 660 L 1060 660 L 1180 780 L 1440 780"
            />
          </g>
        )}

        {/* Left Sweeping Dotted Orbital Arc (Ref 1) */}
        <path
          d="M -60 220 Q 220 340 140 780"
          stroke={invertBeat ? 'rgba(4,6,12,0.25)' : 'rgba(242,244,248,0.22)'}
          strokeWidth="1.1"
          strokeDasharray="3 7"
        />
      </svg>

      {/* Two Minimal Floating Klein-Blue Sigil Tiles on Left Margin (Ref 1) */}
      {!invertBeat && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block"
        >
          <div className={`absolute top-[28%] left-[9%] ${calmFx ? '-rotate-12' : 'boot-tile-float'}`}>
            <KleinSigilTile variant="vesica" size={34} className="shadow-[0_0_24px_rgba(27,66,255,0.45)]" />
          </div>
          <div className={`absolute bottom-[25%] left-[15%] ${calmFx ? 'rotate-6' : 'boot-tile-float-alt'}`}>
            <KleinSigilTile variant="lattice" size={28} className="opacity-85 shadow-[0_0_20px_rgba(27,66,255,0.4)]" />
          </div>
        </div>
      )}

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

      {/* CENTERPIECE: LIVING BLACK HOLE / ORBITAL ECLIPSE SINGULARITY */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div className="relative flex h-[216px] w-[216px] items-center justify-center sm:h-[260px] sm:w-[260px]">
          <svg
            viewBox="0 0 240 240"
            fill="none"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="bh-core" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#010206" stopOpacity="1" />
                <stop offset="68%" stopColor="#04060C" stopOpacity="0.98" />
                <stop offset="86%" stopColor="#1B42FF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#1B42FF" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="boot-blade" x1="120" y1="8" x2="120" y2="232" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={invertBeat ? '#04060C' : '#FFFFFF'} />
                <stop offset="34%" stopColor={invertBeat ? '#04060C' : '#38B6FF'} />
                <stop offset="72%" stopColor="#1B42FF" />
                <stop offset="100%" stopColor={invertBeat ? '#04060C' : '#080C17'} />
              </linearGradient>
              <filter id="boot-glow" x="-35%" y="-35%" width="170%" height="170%">
                <feGaussianBlur stdDeviation="5.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Expanding Gravitational Singularity Ripples */}
            <circle
              cx="120"
              cy="120"
              r="66"
              stroke={invertBeat ? '#04060C' : '#38B6FF'}
              strokeWidth="1.1"
              className={calmFx ? 'opacity-20' : 'boot-ripple'}
              style={{ transformOrigin: '120px 120px' }}
            />
            <circle
              cx="120"
              cy="120"
              r="66"
              stroke={invertBeat ? '#04060C' : '#FFFFFF'}
              strokeWidth="0.9"
              className={calmFx ? 'opacity-10' : 'boot-ripple-delay'}
              style={{ transformOrigin: '120px 120px' }}
            />

            {/* Deep Event Horizon Void Center */}
            {!invertBeat && <circle cx="120" cy="120" r="64" fill="url(#bh-core)" />}

            {/* Breathing Cobalt Plasma Corona */}
            <g
              className={calmFx ? '' : 'boot-corona'}
              style={{ transformOrigin: '120px 120px' }}
            >
              <circle
                cx="120"
                cy="120"
                r="66"
                stroke={invertBeat ? '#04060C' : '#1B42FF'}
                strokeWidth="10"
                opacity={invertBeat ? 0.45 : 0.72}
                filter={invertBeat ? undefined : 'url(#boot-glow)'}
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                transform="rotate(-90 120 120)"
              />
            </g>

            {/* Spinning Inner Accretion Plasma Arcs */}
            <g
              className={calmFx ? '' : 'boot-spin-cw'}
              style={{ transformOrigin: '120px 120px' }}
            >
              <circle
                cx="120"
                cy="120"
                r="56"
                stroke={invertBeat ? '#04060C' : '#38B6FF'}
                strokeWidth="2.1"
                strokeDasharray="48 34 18 46"
                strokeLinecap="round"
                opacity="0.9"
              />
              <circle
                cx="120"
                cy="120"
                r="76"
                stroke={invertBeat ? '#04060C' : '#1B42FF'}
                strokeWidth="1.5"
                strokeDasharray="64 52 24 68"
                opacity="0.85"
              />
            </g>

            {/* Counter-Rotating Outer Orbital Track & Continuously Orbiting White Satellite Moon */}
            <g
              className={calmFx ? '' : 'boot-spin-ccw'}
              style={{ transformOrigin: '120px 120px' }}
            >
              <circle
                cx="120"
                cy="120"
                r="92"
                stroke={invertBeat ? 'rgba(4,6,12,0.4)' : 'rgba(242,244,248,0.32)'}
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <path
                d="M 120 28 A 92 92 0 0 1 198 72"
                stroke={invertBeat ? '#04060C' : '#38B6FF'}
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.75"
              />
              <line
                x1="120"
                y1="120"
                x2="198"
                y2="72"
                stroke={invertBeat ? 'rgba(4,6,12,0.28)' : 'rgba(255,255,255,0.26)'}
                strokeWidth="0.9"
              />
              <circle
                cx="198"
                cy="72"
                r="8.5"
                fill={invertBeat ? '#04060C' : '#FFFFFF'}
                filter={invertBeat ? undefined : 'url(#boot-glow)'}
              />
              <circle cx="42" cy="168" r="3.2" fill="#1B42FF" stroke="#FFFFFF" strokeWidth="1" />
            </g>

            {/* Thick Stark White Eclipse Event-Horizon Ring drawing 0% -> 100% */}
            <circle
              cx="120"
              cy="120"
              r="66"
              stroke={invertBeat ? '#04060C' : '#FFFFFF'}
              strokeWidth="3.4"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 120 120)"
            />

            {/* Vertical Incandescent Monolith Blade piercing through Black Hole */}
            <g
              style={{
                transformOrigin: '120px 120px',
                transform: `scaleY(${Math.max(0.08, progress / 100)})`,
              }}
            >
              <g className={calmFx ? '' : 'boot-blade-glow'}>
                <path
                  d="M120 6 L127.5 120 L124.5 216 L120 234 L115.5 216 L112.5 120 Z"
                  fill="url(#boot-blade)"
                  filter={invertBeat ? undefined : 'url(#boot-glow)'}
                />
                <line
                  x1="120"
                  y1="14"
                  x2="120"
                  y2="222"
                  stroke="#FFFFFF"
                  strokeWidth="1.35"
                  opacity="0.95"
                />
              </g>
            </g>
          </svg>

          {/* Center Numeric Percentage Lock */}
          <span
            className={`font-mono-tech absolute -bottom-2 border px-2.5 py-0.5 text-[11px] tracking-[0.2em] ${
              invertBeat
                ? 'border-[#04060C] bg-[#04060C] text-[#FFFFFF]'
                : 'border-[var(--cobalt)] bg-[#04060C] text-[var(--stark)]'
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
            className={`font-endfield glitch-title mt-3 text-[clamp(18px,4.8vw,30px)] leading-[1.08] font-bold tracking-[-0.015em] uppercase ${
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
              invertBeat ? 'text-[#04060C]/85' : 'text-[var(--alabaster)]/90'
            }`}
          >
            “We shall be the foundation so every system runs without sleep.”
          </p>

          {/* Single Non-Blocking Status Readout (Maximal Default) */}
          <p
            className={`font-mono-tech mt-6 text-[10px] tracking-[0.2em] uppercase transition-opacity duration-300 ${
              ready ? 'opacity-100' : 'opacity-75'
            } ${invertBeat ? 'text-[#04060C]' : 'text-[var(--azure)]'}`}
          >
            {ready ? 'ENTERING // SOUND ON · FX FULL' : 'AUTO-ENGAGING // SOUND ON · FX FULL'}
          </p>
        </div>
      </div>

      {/* BOTTOM SYSTEM SPEC BAR */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-current/15 pt-3 font-mono-tech text-[9.5px] tracking-[0.16em] uppercase opacity-75">
        <span>RAW WEBGL2 GLSL · D-PHRYGIAN AUDIO</span>
        <span>MAXIMAL DEFAULT · TAP TO SKIP</span>
      </div>
    </div>
  );
};
