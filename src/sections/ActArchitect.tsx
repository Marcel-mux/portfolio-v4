import React, { useEffect, useRef, useState } from 'react';
import { CipherText } from '../components/CipherText';
import { MeshSchematic } from '../components/MeshSchematic';
import { FoundationCipherSVG, YReticles } from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

interface ActArchitectProps {
  calmFx: boolean;
  onTriggerPulse?: () => void;
}

const FACTS = [
  { label: 'BASED IN', value: 'Nusantara (IKN), Indonesia' },
  { label: 'TIMEZONE', value: 'WITA · UTC+8 (Remote Global)' },
  { label: 'EDUCATION', value: 'Politeknik Negeri Manado' },
  { label: 'CORE STACK', value: 'Python, TypeScript, React/Next.js, Node.js, Linux, Tailscale' },
];

export const ActArchitect: React.FC<ActArchitectProps> = ({ calmFx, onTriggerPulse }) => {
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
      className="relative z-10 bg-[rgba(4,6,12,0.93)] py-[var(--sec-pad)]"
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
                <img
                  src="/assets/projects/profile.jpg"
                  alt="Portrait of Marcelino M. Turangan"
                  loading="lazy"
                  decoding="async"
                  className="lunar-relief h-full w-full object-cover object-top"
                />

                {/* Orbital Eclipse Halo aligned behind the silhouette in screen blend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[30%] left-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 mix-blend-screen opacity-50 transition-opacity duration-300 group-hover:opacity-95"
                >
                  <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(27,66,255,0.42)_0%,rgba(56,182,255,0.16)_46%,transparent_72%)]" />
                  <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
                    <g className="orbit-cw" style={{ transformOrigin: '120px 120px' }}>
                      <circle
                        cx="120"
                        cy="120"
                        r="98"
                        stroke="#38B6FF"
                        strokeWidth="0.9"
                        strokeDasharray="4 6"
                        opacity="0.55"
                      />
                      <circle cx="120" cy="22" r="3" fill="#FFFFFF" opacity="0.85" />
                    </g>
                    <circle
                      cx="120"
                      cy="120"
                      r="74"
                      stroke="#1B42FF"
                      strokeWidth="1.2"
                      opacity="0.7"
                    />
                    <line x1="120" y1="6" x2="120" y2="234" stroke="#38B6FF" strokeWidth="0.6" opacity="0.28" />
                  </svg>
                </div>

                {/* Dual-layer Cyan / Magenta RGB Glitch Slice Ghosts */}
                {!calmFx && (
                  <>
                    <img
                      src="/assets/projects/profile.jpg"
                      alt=""
                      aria-hidden="true"
                      className="portrait-glitch-c"
                    />
                    <img
                      src="/assets/projects/profile.jpg"
                      alt=""
                      aria-hidden="true"
                      className="portrait-glitch-m"
                    />
                  </>
                )}

                {/* Bayer / Halftone dot matrix & Cobalt moonlight rim */}
                <div aria-hidden="true" className="portrait-halftone pointer-events-none absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[rgba(27,66,255,0.26)] via-transparent to-[rgba(56,182,255,0.14)] mix-blend-screen transition-opacity duration-300 group-hover:opacity-45"
                />

                {/* Biometric Scan Sweep + Klein-Blue Knockout Burst */}
                {!calmFx && <div aria-hidden="true" className="portrait-scan-beam" />}
                <div aria-hidden="true" className="klein-flash-layer" />

                {/* Top Biometric Telemetry HUD (clears 4-corner YReticles) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[10px] right-8 left-8 z-20 flex items-center justify-between gap-2"
                >
                  <span className="font-mono-tech inline-flex items-center gap-1.5 border border-[var(--line-dark)] bg-[rgba(4,6,12,0.74)] px-1.5 py-0.5 text-[8.5px] tracking-[0.14em] text-[var(--alabaster)] uppercase backdrop-blur-[2px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]" />
                    MUX-01
                  </span>
                  <span className="font-mono-tech border border-[var(--line-dark)] bg-[rgba(4,6,12,0.74)] px-1.5 py-0.5 text-[8.5px] tracking-[0.14em] text-[var(--azure)] uppercase backdrop-blur-[2px] transition-colors group-hover:border-[var(--cobalt)] group-hover:text-[var(--stark)]">
                    {pulsing ? 'INVERT // BURST' : 'ECLIPSE SYNC'}
                  </span>
                </div>

                <YReticles color="#FFFFFF" />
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
                  {pulsing ? 'SIGNAL // LOCKED' : 'TAP: SIGNAL PULSE'}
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
                <FoundationCipherSVG text="ARCHITECT" height={15} className="text-[var(--stark)]" />
                <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--azure)] uppercase">
                  ACT IV // THE ARCHITECT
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
            <dl className="grid grid-cols-1 gap-4 border-y border-[var(--line-dark)] py-5 sm:grid-cols-2">
              {FACTS.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--ash)] uppercase">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--alabaster)]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Full-Width Interactive 6-Node Tailscale Constellation (balances desktop grid cleanly) */}
        <div className="mt-10 lg:mt-12">
          <MeshSchematic />
        </div>
      </div>
    </section>
  );
};
