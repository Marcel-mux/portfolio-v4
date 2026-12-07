import React from 'react';
import { CipherText } from '../components/CipherText';
import { MeshSchematic } from '../components/MeshSchematic';
import { FoundationCipherSVG, YReticles } from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

interface ActArchitectProps {
  calmFx: boolean;
}

const FACTS = [
  { label: 'BASED IN', value: 'Nusantara (IKN), Indonesia' },
  { label: 'TIMEZONE', value: 'WITA · UTC+8 (Remote Global)' },
  { label: 'EDUCATION', value: 'Politeknik Negeri Manado' },
  { label: 'CORE STACK', value: 'Python, TypeScript, React/Next.js, Node.js, Linux, Tailscale' },
];

export const ActArchitect: React.FC<ActArchitectProps> = ({ calmFx }) => {
  return (
    <section
      id="architect"
      aria-labelledby="architect-heading"
      className="relative z-10 bg-[rgba(4,6,12,0.93)] py-[var(--sec-pad)]"
    >
      <div className="f-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-12">
          {/* Left Column: Lunar Bas-Relief Portrait (Frames 17 & 18) */}
          <div className="space-y-5">
            <figure
              tabIndex={0}
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="portrait-frame group relative overflow-hidden border border-[var(--line-dark-strong)] bg-[var(--abyss)] focus:outline-none"
            >
              {/* Vertical stark white accent edge (Frame 18 totem echo) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 z-20 w-1.5 bg-[var(--stark)] transition-colors duration-300 group-hover:bg-[var(--cobalt)]"
              />
              <div className="relative aspect-[4/4.35] overflow-hidden bg-[var(--void)]">
                <img
                  src="/assets/projects/profile.jpg"
                  alt="Portrait of Marcelino M. Turangan"
                  loading="lazy"
                  decoding="async"
                  className="lunar-relief h-full w-full object-cover object-top"
                />
                {/* Subtle cobalt moonlight rim gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[rgba(27,66,255,0.22)] via-transparent to-[rgba(56,182,255,0.12)] mix-blend-screen transition-opacity duration-300 group-hover:opacity-20"
                />
                <YReticles color="#FFFFFF" />
              </div>

              <figcaption className="font-mono-tech flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line-dark)] bg-[var(--void)] px-4 py-3 text-[10px] tracking-[0.15em] text-[var(--silver)] uppercase">
                <span>FIG.01 // MARCELINO M.T</span>
                <span className="hidden text-[var(--azure)] sm:inline">HOVER: CHROMA REVEAL</span>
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
