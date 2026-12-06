import React, { useCallback, useEffect, useState } from 'react';
import { FoundationCipherSVG, KleinSigilTile, YReticles } from './SacredVectors';

interface BootPreloaderProps {
  calmFx: boolean;
  onEnter: (withAudio: boolean) => void;
}

const BOOT_PHASES = [
  'INITIALIZING SUBSTRATE // NODE.IKN',
  'IGNITING SINGULARITY ECLIPSE SHADER',
  'LINKING 6-NODE ZERO-TRUST MESH',
  'FOUNDATION PROTOCOL // READY',
];

/**
 * Opening Title & Loading Sequence ("THE FOUNDATION")
 * - Translucent veil over the live WebGL2 Eclipse + GlitchBackdrop text/shards
 * - Continuous 60fps animated Black Hole / Orbital Eclipse Singularity emblem:
 *   rotating accretion arcs, continuous orbiting satellite moon, expanding gravitational
 *   ripples, pulsing cobalt corona, shimmering vertical monolith blade, and sweeping scanline.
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

  // Crisp 1.2s ignition curve + 155ms Frame-125319 negative invert beat at ~72%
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Initialize The Foundation portfolio"
      className={`fixed inset-0 z-[90] flex flex-col justify-between overflow-hidden px-5 py-6 transition-all duration-200 sm:px-10 sm:py-8 ${
        invertBeat
          ? 'bg-[#F4F6FA] text-[#04060C]'
          : 'bg-[rgba(4,6,12,0.58)] text-[var(--alabaster)]'
      } ${exiting ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      {/* Living Drifting Bayer Cobalt Dot-Matrix + Scanlines over Live WebGL2 Canvas */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${calmFx ? '' : 'boot-grid-drift'}`}
        style={{
          backgroundImage: invertBeat
            ? 'radial-gradient(rgba(4,6,12,0.16) 1px, transparent 1px)'
            : 'radial-gradient(circle at 50% 44%, rgba(27,66,255,0.24) 0%, rgba(13,32,138,0.1) 30%, rgba(4,6,12,0.45) 70%), radial-gradient(rgba(56,182,255,0.18) 1px, transparent 1px), repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 3px)',
          backgroundSize: invertBeat ? '8px 8px' : '100% 100%, 20px 20px, 100% 3px',
        }}
      />

      {/* Sweeping Horizontal Telemetry Scan Beam */}
      {!calmFx && !invertBeat && (
        <div
          aria-hidden="true"
          className="boot-scan-beam pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[rgba(56,182,255,0.16)] to-transparent"
        />
      )}

      {/* Giant Slowly Rotating Sacred Astrolabe Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 900"
        fill="none"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[min(115vw,760px)] w-[min(115vw,760px)] -translate-x-1/2 -translate-y-1/2 opacity-20"
      >
        <g className={calmFx ? '' : 'orbit-ccw'} style={{ transformOrigin: '450px 450px' }}>
          <circle
            cx="450"
            cy="450"
            r="390"
            stroke={invertBeat ? '#04060C' : '#FFFFFF'}
            strokeWidth="0.9"
            strokeDasharray="6 10"
          />
          <circle
            cx="450"
            cy="450"
            r="310"
            stroke={invertBeat ? '#04060C' : '#1B42FF'}
            strokeWidth="1.2"
            strokeDasharray="24 14"
          />
          <line x1="60" y1="450" x2="840" y2="450" stroke={invertBeat ? '#04060C' : '#FFFFFF'} strokeWidth="0.6" />
          <line x1="450" y1="60" x2="450" y2="840" stroke={invertBeat ? '#04060C' : '#FFFFFF'} strokeWidth="0.6" />
          <rect x="444" y="54" width="12" height="12" fill="#1B42FF" />
          <rect x="834" y="444" width="10" height="10" stroke="#38B6FF" strokeWidth="1.2" />
        </g>
      </svg>

      {/* 4-Corner Crisp Y-Viewfinder Reticles */}
      <YReticles color={invertBeat ? '#04060C' : 'rgba(255,255,255,0.75)'} />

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
        <div className="relative flex h-[220px] w-[220px] items-center justify-center sm:h-[264px] sm:w-[264px]">
          <svg
            viewBox="0 0 240 240"
            fill="none"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="bh-core" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#010206" stopOpacity="1" />
                <stop offset="68%" stopColor="#04060C" stopOpacity="0.96" />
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

            {/* Spinning Inner Accretion Plasma Arcs (Continuous 60fps) */}
            <g
              className={calmFx ? '' : 'boot-spin-cw'}
              style={{ transformOrigin: '120px 120px' }}
            >
              <circle
                cx="120"
                cy="120"
                r="56"
                stroke={invertBeat ? '#04060C' : '#38B6FF'}
                strokeWidth="2.2"
                strokeDasharray="48 34 18 46"
                strokeLinecap="round"
                opacity="0.9"
              />
              <circle
                cx="120"
                cy="120"
                r="76"
                stroke={invertBeat ? '#04060C' : '#1B42FF'}
                strokeWidth="1.6"
                strokeDasharray="64 52 24 68"
                opacity="0.85"
              />
              <rect x="117" y="40" width="6" height="6" transform="rotate(45 120 43)" fill="#2CF2C4" />
            </g>

            {/* Counter-Rotating Outer Accretion Ring & Continuously Orbiting Satellite Moon */}
            <g
              className={calmFx ? '' : 'boot-spin-ccw'}
              style={{ transformOrigin: '120px 120px' }}
            >
              <circle
                cx="120"
                cy="120"
                r="92"
                stroke={invertBeat ? 'rgba(4,6,12,0.4)' : 'rgba(242,244,248,0.34)'}
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              {/* Trailing orbital arc behind moon */}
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
                stroke={invertBeat ? 'rgba(4,6,12,0.28)' : 'rgba(255,255,255,0.28)'}
                strokeWidth="0.9"
              />
              <circle
                cx="198"
                cy="72"
                r="8.5"
                fill={invertBeat ? '#04060C' : '#FFFFFF'}
                filter={invertBeat ? undefined : 'url(#boot-glow)'}
              />
              {/* Opposite micro satellite */}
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

            {/* Rotating Subtle Crosshair Reticle */}
            <g
              className={calmFx ? '' : 'boot-spin-slow'}
              style={{ transformOrigin: '120px 120px' }}
              opacity="0.3"
            >
              <line x1="10" y1="120" x2="230" y2="120" stroke={invertBeat ? '#04060C' : '#FFFFFF'} strokeWidth="0.8" />
              <line x1="120" y1="10" x2="120" y2="230" stroke={invertBeat ? '#04060C' : '#38B6FF'} strokeWidth="0.7" />
            </g>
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
              invertBeat ? 'text-[#04060C]/85' : 'text-[var(--alabaster)]/90'
            }`}
          >
            “We shall be the foundation so every system runs without sleep.”
          </p>

          {/* Entry Gate Actions */}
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
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-current/15 pt-3 font-mono-tech text-[9.5px] tracking-[0.16em] uppercase opacity-75">
        <span>RAW WEBGL2 GLSL · D-PHRYGIAN AUDIO</span>
        <span>[ENTER] AUDIO · [ESC] SILENT</span>
      </div>
    </div>
  );
};
