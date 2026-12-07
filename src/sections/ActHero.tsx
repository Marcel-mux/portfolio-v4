import React, { useEffect, useState } from 'react';
import { HERO_METRICS } from '../data/portfolio';
import { CipherText } from '../components/CipherText';
import {
  AnimatedSwordTotem,
  FoundationCipherSVG,
  KleinSigilTile,
  YReticles,
} from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

const formatIknTime = (): string =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Makassar',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());

interface ActHeroProps {
  calmFx: boolean;
  onNavigate: (id: string) => void;
  onTriggerShockwave: () => void;
}

export const ActHero: React.FC<ActHeroProps> = ({
  calmFx,
  onNavigate,
  onTriggerShockwave,
}) => {
  const [clock, setClock] = useState<string>(formatIknTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatIknTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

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

      {/* Animated Heraldic Sword-Pillar & Sunburst Totem (Frames 125340 -> 125344) — visible on mobile & desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-2 z-[5] h-[290px] w-[104px] -translate-y-1/2 opacity-45 sm:right-6 sm:h-[400px] sm:w-[144px] sm:opacity-85 lg:right-14 lg:h-[440px] lg:w-[158px]"
      >
        <AnimatedSwordTotem className="h-full w-full" />
      </div>

      {/* Top Hero Coordinate Telemetry & Digital Clock */}
      <div className="f-container relative z-10 flex items-center justify-between gap-2 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-2 border border-[var(--line-dark-strong)] bg-[rgba(4,6,12,0.78)] px-2.5 py-1 font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--alabaster)] uppercase backdrop-blur-sm sm:px-3 sm:text-[10px] sm:tracking-[0.16em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--phosphor)] shadow-[0_0_7px_var(--phosphor)]" />
            AVAILABLE REMOTE · IKN
          </span>
        </div>

        <div className="flex items-center gap-3.5">
          <span className="font-mono-tech hidden text-[10px] tracking-[0.16em] text-[var(--silver)] uppercase sm:inline">
            0.9714° S · 116.7056° E
          </span>
          <span className="hidden text-[var(--ash)] sm:inline" aria-hidden="true">
            |
          </span>
          <time
            dateTime={clock}
            aria-label={`Local Nusantara time ${clock} WITA`}
            className="inline-flex items-center gap-2 border border-[var(--line-dark-strong)] bg-[rgba(4,6,12,0.78)] px-2.5 py-1 font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--stark)] uppercase tabular-nums backdrop-blur-sm sm:px-3 sm:text-[10px] sm:tracking-[0.16em]"
          >
            <span className="h-1.5 w-1.5 bg-[var(--cobalt)] shadow-[0_0_7px_var(--cobalt)]" />
            <span>{clock}</span>
            <span className="text-[var(--azure)]">WITA</span>
          </time>
        </div>
      </div>

      {/* Main Editorial Monolith Content */}
      <div className="f-container relative z-10 my-auto py-5 sm:py-8">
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
      <div className="f-container relative z-10 pb-16 sm:pb-14">
        <div className="grid grid-cols-2 gap-4 border border-[var(--line-dark)] bg-[rgba(4,6,12,0.82)] p-4 backdrop-blur-md sm:grid-cols-4 sm:border-x-0 sm:border-y sm:bg-[rgba(4,6,12,0.68)] sm:px-0 sm:py-5">
          {HERO_METRICS.map((m) => (
            <div
              key={m.label}
              className="border-l border-[var(--line-dark)] pl-3.5 first:border-l-0 first:pl-0 max-sm:odd:border-l-0 max-sm:odd:pl-0"
            >
              <p className="font-display text-2xl leading-none font-bold tracking-[-0.02em] text-[var(--stark)] sm:text-3xl">
                {m.value}
              </p>
              <p className="font-mono-tech mt-2 text-[10px] leading-none tracking-[0.16em] text-[var(--ash)] uppercase">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
