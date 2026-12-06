import React from 'react';
import { HERO_METRICS } from '../data/portfolio';
import { CipherText } from '../components/CipherText';
import type { MontageScene } from '../components/GlitchBackdrop';
import {
  AnimatedSwordTotem,
  FoundationCipherSVG,
  KleinSigilTile,
  YReticles,
} from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

interface ActHeroProps {
  calmFx: boolean;
  scene: MontageScene;
  onNavigate: (id: string) => void;
  onTriggerShockwave: () => void;
}

const SCENE_LABELS: Record<MontageScene, string> = {
  eclipse: 'PHASE // ECLIPSE',
  entropy: 'PHASE // ENTROPY.COLLAGE',
  invert: 'PHASE // NEGATIVE.INVERT',
  klein: 'PHASE // KLEIN.KNOCKOUT',
  dither: 'PHASE // BAYER.DITHER',
};

export const ActHero: React.FC<ActHeroProps> = ({
  calmFx,
  scene,
  onNavigate,
  onTriggerShockwave,
}) => {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a, button')) return;
        onTriggerShockwave();
      }}
      className="relative z-10 flex min-h-[calc(100svh-var(--bar-top)-var(--bar-bot))] cursor-crosshair flex-col justify-between overflow-hidden py-10 sm:py-14"
    >
      {/* 4-Corner Viewfinder Reticles (Frames 125340, 125344, 125521) */}
      <YReticles color="rgba(255,255,255,0.72)" />

      {/* Strong responsive contrast scrim so Hero typography punches out cleanly on mobile & desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] bg-[linear-gradient(180deg,rgba(4,6,12,0.72)_0%,rgba(4,6,12,0.58)_45%,rgba(4,6,12,0.84)_100%)] sm:bg-[linear-gradient(90deg,rgba(4,6,12,0.86)_0%,rgba(4,6,12,0.56)_54%,rgba(4,6,12,0.18)_100%)]"
      />

      {/* Animated Heraldic Sword-Pillar & Sunburst Totem (Frames 125340 -> 125344) — Desktop/Tablet only so mobile stays crystal clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-6 z-[5] hidden h-[400px] w-[144px] -translate-y-1/2 opacity-75 mix-blend-difference sm:block lg:right-14 lg:h-[440px] lg:w-[158px]"
      >
        <AnimatedSwordTotem className="h-full w-full" />
      </div>

      {/* Subtle Kinetic Vector Astrolabe Rings overlaying the WebGL Eclipse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[8%] hidden -translate-y-1/2 lg:block"
      >
        <svg width="460" height="460" viewBox="0 0 460 460" fill="none" className="opacity-45">
          <g className="orbit-cw" style={{ transformOrigin: '230px 230px' }}>
            <circle cx="230" cy="230" r="204" stroke="#FFFFFF" strokeWidth="0.7" strokeDasharray="3 7" />
            <rect x="226" y="22" width="8" height="8" fill="#1B42FF" />
            <rect x="428" y="226" width="6" height="6" stroke="#FFFFFF" strokeWidth="1" />
          </g>
          <g className="orbit-ccw" style={{ transformOrigin: '230px 230px' }}>
            <circle cx="230" cy="230" r="154" stroke="#38B6FF" strokeWidth="0.6" strokeDasharray="18 10" />
            <path d="M230 62 L235 72 L225 72 Z" fill="#FFFFFF" />
          </g>
          <line x1="20" y1="230" x2="440" y2="230" stroke="rgba(255,255,255,0.14)" strokeWidth="0.7" />
          <line x1="230" y1="20" x2="230" y2="440" stroke="rgba(255,255,255,0.14)" strokeWidth="0.7" />
        </svg>
      </div>

      {/* Top Hero Coordinate Telemetry + Live Montage Phase Stamp */}
      <div className="f-container relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 border border-[var(--line-dark-strong)] bg-[rgba(4,6,12,0.78)] px-3 py-1 font-mono-tech text-[10px] tracking-[0.16em] text-[var(--alabaster)] uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--phosphor)] shadow-[0_0_7px_var(--phosphor)]" />
            AVAILABLE REMOTE · IKN
          </span>
          <span
            className={`font-mono-tech border px-2.5 py-1 text-[9.5px] tracking-[0.16em] uppercase backdrop-blur-sm transition-colors ${
              scene === 'invert'
                ? 'border-[var(--stark)] bg-[var(--stark)] text-[var(--void)]'
                : scene === 'klein' || scene === 'dither'
                  ? 'border-[var(--azure)] bg-[var(--cobalt)] text-[var(--stark)]'
                  : 'border-[var(--line-dark)] bg-[rgba(4,6,12,0.72)] text-[var(--azure)]'
            }`}
          >
            {SCENE_LABELS[scene]}
          </span>
        </div>

        <div className="font-mono-tech hidden items-center gap-4 text-[10px] tracking-[0.16em] text-[var(--silver)] uppercase sm:flex">
          <span>0.9714° S · 116.7056° E</span>
          <span className="text-[var(--ash)]">|</span>
          <span className="text-[var(--azure)]">TAP FIELD TO INVERT / GLITCH</span>
        </div>
      </div>

      {/* Main Editorial Monolith Content */}
      <div className="f-container relative z-10 my-auto py-8 sm:py-12">
        <div className="max-w-5xl">
          <div className="mb-4 flex items-center gap-3.5 sm:mb-5">
            <KleinSigilTile variant="eclipse" size={34} className="-rotate-6" />
            <FoundationCipherSVG text="FND-01" height={17} className="text-[var(--stark)]" />
            <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--azure)] uppercase">
              ACT I // THE MONOLITH
            </span>
          </div>

          <h1 className="font-endfield text-[length:var(--text-hero)] leading-[0.96] font-bold tracking-[-0.015em] text-[var(--stark)] uppercase drop-shadow-[0_6px_28px_rgba(4,6,12,0.95)]">
            <span className="glitch-title" data-text="MARCELINO">
              <CipherText
                text="MARCELINO"
                calmFx={calmFx}
                onStep={() => foundationAudio.cipherStep()}
              />
            </span>
            <br />
            <span className="glitch-title" data-text="TURANGAN">
              <CipherText
                text="TURANGAN"
                calmFx={calmFx}
                onStep={() => foundationAudio.cipherStep()}
              />
            </span>
            <span className="font-serif-cinema mt-3 block text-[length:var(--text-hero-sub)] leading-[1.08] font-medium tracking-[0.01em] text-[var(--alabaster)] normal-case italic drop-shadow-[0_2px_16px_rgba(4,6,12,0.95)]">
              Foundations that run themselves.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[length:var(--text-body)] leading-[1.68] text-[var(--alabaster)]/90 drop-shadow-[0_2px_12px_rgba(4,6,12,0.95)] sm:mt-6">
            Autonomous AI agent gateways, sharp Web/PWA interfaces, and 24/7 self-hosted Linux
            infrastructure. Built solo with production discipline — zero fragile glue code.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('work')}
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="btn-foundation invert-interactive"
            >
              <span>Explore Constructs</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('signal')}
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="btn-foundation btn-foundation-ghost invert-interactive"
            >
              <span>Establish Signal</span>
            </button>

            <a
              href="/assets/CV_Marcelino_M_Turangan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="font-mono-tech rgb-hover ml-1 border-b border-[var(--line-dark-strong)] pb-1 text-[11px] tracking-[0.15em] text-[var(--silver)] uppercase transition-colors hover:border-[var(--stark)] hover:text-[var(--stark)]"
            >
              ATS CV (PDF) ↗
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Production Telemetry Strip */}
      <div className="f-container relative z-10">
        <div className="grid grid-cols-2 gap-4 border border-[var(--line-dark)] bg-[rgba(4,6,12,0.82)] p-4 backdrop-blur-md sm:grid-cols-4 sm:border-x-0 sm:border-b-0 sm:bg-[rgba(4,6,12,0.68)] sm:px-0 sm:pt-5 sm:pb-0">
          {HERO_METRICS.map((m) => (
            <div key={m.label} className="border-l border-[var(--line-dark)] pl-3.5 first:border-l-0 first:pl-0">
              <p className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--stark)] sm:text-3xl">
                {m.value}
              </p>
              <p className="font-mono-tech mt-0.5 text-[10px] tracking-[0.16em] text-[var(--ash)] uppercase">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
