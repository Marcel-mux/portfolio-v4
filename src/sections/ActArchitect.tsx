import React, { useEffect, useRef, useState } from 'react';
import { CipherText } from '../components/CipherText';
import { TerminalTypewriter } from '../components/TerminalTypewriter';
import { MeshSchematic } from '../components/MeshSchematic';
import { StackMarquee } from '../components/StackMarquee';
import { FoundationMediaPlayer } from '../components/FoundationMediaPlayer';
import type { ExperienceMode } from '../components/CinemaFrame';
import { FoundationCipherSVG, TacticalBrackets, YReticles } from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

interface ActArchitectProps {
  calmFx: boolean;
  ready?: boolean;
  experienceMode: ExperienceMode;
  onEnsureMaximal: () => void;
  onTriggerPulse?: () => void;
}

const FACTS = [
  { label: 'BASED IN', value: 'Nusantara (IKN), Indonesia' },
  { label: 'TIMEZONE', value: 'WITA · UTC+8 (Remote Global)' },
  { label: 'EDUCATION', value: 'Politeknik Negeri Manado' },
  { label: 'CORE STACK', value: 'Python, TypeScript, React/Next.js, Node.js, Linux, Tailscale' },
];

export const ActArchitect: React.FC<ActArchitectProps> = ({
  calmFx,
  ready = true,
  experienceMode,
  onEnsureMaximal,
  onTriggerPulse,
}) => {
  const [pulsing, setPulsing] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const pulseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const handlePortraitPulse = () => {
    setPulseCount((n) => n + 1);
    if (!calmFx) {
      setPulsing(true);
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = window.setTimeout(() => setPulsing(false), 320);
    }
    onTriggerPulse?.();
  };

  return (
    <section
      id="architect"
      aria-labelledby="architect-heading"
      className="relative z-10 scroll-mt-[var(--bar-top)] bg-[rgba(4,6,12,0.93)] py-[var(--sec-pad)]"
    >
      <div className="f-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-12">
          {/* Left Column: Lunar Bas-Relief Portrait + Foundation Signal Sync (Frames 17 & 18) */}
          <div className="space-y-5">
            <figure
              role="button"
              tabIndex={0}
              aria-label="Trigger Foundation optical signal pulse on Marcelino portrait"
              onClick={handlePortraitPulse}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handlePortraitPulse();
                }
              }}
              onMouseEnter={() => foundationAudio.hoverTick()}
              className={`portrait-frame group relative cursor-crosshair overflow-hidden border border-[var(--line-dark-strong)] bg-[var(--abyss)] transition-colors duration-300 hover:border-[var(--cobalt)] focus:outline-none ${
                pulsing ? 'portrait-pulsing border-[var(--azure)]' : ''
              }`}
            >
              {/* Vertical stark white accent edge (Frame 18 totem echo) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 z-30 w-1.5 bg-[var(--stark)] transition-colors duration-300 group-hover:bg-[var(--cobalt)]"
              />

              <div
                className={`relative aspect-[4/4.35] overflow-hidden bg-[var(--void)] ${
                  pulsing && !calmFx ? 'portrait-pulse-invert' : ''
                }`}
              >
                <div className="portrait-base relative h-full w-full">
                  <img
                    src="/assets/projects/profile.jpg"
                    alt="Portrait of Marcelino M. Turangan"
                    loading="lazy"
                    decoding="async"
                    className="lunar-relief h-full w-full object-cover object-top"
                  />

                  {/* Periodic Foundation Negative-Invert & Redaction Slices across the sunglasses */}
                  {!calmFx && (
                    <>
                      <img
                        src="/assets/projects/profile.jpg"
                        alt=""
                        aria-hidden="true"
                        className="visor-neg-band"
                      />
                      <img
                        src="/assets/projects/profile.jpg"
                        alt=""
                        aria-hidden="true"
                        className="visor-tear-shift"
                      />
                      <div aria-hidden="true" className="visor-redact-cobalt" />
                      <div aria-hidden="true" className="visor-redact-stark" />
                    </>
                  )}
                </div>

                {/* Bayer / Halftone dot matrix & Cobalt moonlight rim */}
                <div aria-hidden="true" className="portrait-halftone pointer-events-none absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[rgba(27,66,255,0.26)] via-transparent to-[rgba(56,182,255,0.14)] mix-blend-screen transition-opacity duration-300 group-hover:opacity-45"
                />

                {/* Klein-Blue Knockout Burst */}
                <div aria-hidden="true" className="klein-flash-layer" />

                {/* Top Biometric Telemetry HUD (clears 4-corner YReticles) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[10px] right-8 left-8 z-20 flex items-center justify-between gap-2"
                >
                  <span className="font-mono-tech inline-flex items-center gap-1.5 border border-[var(--line-dark)] bg-[rgba(4,6,12,0.74)] px-1.5 py-0.5 text-[8.5px] tracking-[0.14em] text-[var(--alabaster)] uppercase backdrop-blur-[2px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]" />
                    IKN · UTC+8
                  </span>
                  <span className="font-mono-tech border border-[var(--line-dark)] bg-[rgba(4,6,12,0.74)] px-1.5 py-0.5 text-[8.5px] tracking-[0.14em] text-[var(--azure)] uppercase backdrop-blur-[2px] transition-colors group-hover:border-[var(--cobalt)] group-hover:text-[var(--stark)]">
                    {pulsing ? 'PULSE ACTIVE' : 'PORTRAIT'}
                  </span>
                </div>

                <YReticles color="#FFFFFF" />
                <TacticalBrackets color="var(--azure)" size={8} />
              </div>

              <figcaption className="font-mono-tech flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line-dark)] bg-[var(--void)] px-4 py-3 text-[10px] tracking-[0.15em] text-[var(--silver)] uppercase">
                <span>
                  <CipherText
                    text="FIG.01 // MARCELINO M.T"
                    calmFx={calmFx}
                    replayKey={pulseCount}
                  />
                </span>
                <span className="text-[var(--azure)] transition-colors group-hover:text-[var(--stark)]">
                  {pulsing ? 'PULSE ACTIVE' : 'CLICK TO PULSE'}
                </span>
              </figcaption>
            </figure>

            {/* Quick Credential Links */}
            <div className="flex flex-wrap gap-3">
              <a
                href="/assets/CV_Marcelino_M_Turangan.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => foundationAudio.hoverTick()}
                className="btn-foundation flex-1 justify-between"
              >
                <span>Download ATS CV</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href="https://github.com/Marcel-mux"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => foundationAudio.hoverTick()}
                className="btn-foundation btn-foundation-ghost"
              >
                <span>@Marcel-mux ↗</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Bio + Structured Facts */}
          <div className="space-y-7">
            <header>
              <div className="mb-3 flex items-center gap-3">
                <FoundationCipherSVG
                  text="ARCHITECT"
                  height={15}
                  calmFx={calmFx}
                  onStep={() => foundationAudio.cipherStep()}
                  className="text-[var(--stark)]"
                />
                <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--azure)] uppercase">
                  <TerminalTypewriter
                    text="ACT IV // THE ARCHITECT"
                    calmFx={calmFx}
                    delayMs={130}
                    onStep={() => foundationAudio.cipherStep()}
                  />
                </span>
              </div>
              <h2
                id="architect-heading"
                className="font-display text-[length:var(--text-h2)] leading-[1.03] font-bold tracking-[-0.03em] text-[var(--stark)] uppercase"
              >
                <CipherText
                  text="QUIETLY OBSESSIVE ABOUT HOW SYSTEMS HOLD UP."
                  calmFx={calmFx}
                  onStep={() => foundationAudio.cipherStep()}
                />
              </h2>
            </header>

            <div className="space-y-4 text-[length:var(--text-body)] leading-[1.72] text-[var(--silver)]">
              <p>
                Six-plus years running Linux daily — from EndeavourOS and CachyOS workstations to
                hardened Oracle Cloud ARM64 servers. I got tired of brittle glue code and built my
                own AI gateways, mobile PWAs, and self-healing <code className="font-mono-tech text-[var(--alabaster)]">systemd</code> stacks
                from scratch.
              </p>
              <p>
                I work solo on purpose: one direct conversation, disciplined architecture, zero
                layers between the problem and the fix. Based in Nusantara (IKN), building
                autonomous agents, sharp Web/PWA interfaces, and 24/7 self-hosted infrastructure for
                remote teams.
              </p>
            </div>

            {/* Structured Facts Grid */}
            <div className="relative border border-[var(--line-dark)] bg-[rgba(8,12,23,0.65)] p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between border-b border-[var(--line-dark)] pb-2">
                <span className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[var(--azure)] uppercase">
                  <CipherText
                    text="PROFILE"
                    calmFx={calmFx}
                    ready={ready}
                    durationMs={920}
                    delayMs={60}
                    rootMargin="0px 0px -14% 0px"
                    replayOnReenter
                    triggerOnHover
                    onStep={() => foundationAudio.cipherStep()}
                  />
                </span>
                <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--silver)] uppercase">
                  IKN · UTC+8
                </span>
              </div>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {FACTS.map((f, idx) => (
                  <div key={f.label}>
                    <dt className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--ash)] uppercase">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-sm text-[var(--alabaster)]">
                      <TerminalTypewriter
                        text={f.value}
                        calmFx={calmFx}
                        ready={ready}
                        delayMs={150 + idx * 110}
                        charMs={20}
                        rootMargin="0px 0px -14% 0px"
                        replayOnReenter
                        onStep={() => foundationAudio.cipherStep()}
                      />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Infinite Core & Tech Stack Telemetry Marquee */}
        <div className="mt-10 lg:mt-12">
          <StackMarquee calmFx={calmFx} ready={ready} />
        </div>

        {/* Full-Width Interactive 6-Node Tailscale Constellation (balances desktop grid cleanly) */}
        <div className="mt-6 lg:mt-8">
          <MeshSchematic calmFx={calmFx} />
        </div>

        {/* Dedicated OST Media Player Card below Telemetry */}
        <div className="mt-6 lg:mt-8">
          <FoundationMediaPlayer
            calmFx={calmFx}
            experienceMode={experienceMode}
            onEnsureMaximal={onEnsureMaximal}
          />
        </div>
      </div>
    </section>
  );
};
