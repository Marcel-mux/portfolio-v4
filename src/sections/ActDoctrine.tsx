import React from 'react';
import { DOCTRINE_PILLARS } from '../data/portfolio';
import { CipherText } from '../components/CipherText';
import { FoundationCipherSVG, KleinSigilTile } from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

interface ActDoctrineProps {
  calmFx: boolean;
  onNavigate: (id: string) => void;
}

/**
 * ACT III // THE DOCTRINE — Full Stark Alabaster Polarity Inversion (Frames 16 & 19)
 * Pure #F2F4F8 architectural surface, pitch-black ink, 32° diagonal stippled split,
 * and floating #1B42FF Klein-Blue sigil tiles.
 */
export const ActDoctrine: React.FC<ActDoctrineProps> = ({ calmFx, onNavigate }) => {
  return (
    <section
      id="doctrine"
      aria-labelledby="doctrine-heading"
      className="act-doctrine-clip relative z-20 overflow-hidden"
    >
      {/* Diagonal Stippled Graphic Plane (Frame 16) */}
      <div
        aria-hidden="true"
        className="stipple-plane pointer-events-none absolute top-0 right-0 h-full w-1/2 opacity-55"
        style={{ clipPath: 'polygon(36% 0, 100% 0, 100% 100%, 4% 100%)' }}
      />

      {/* Hairline Sacred Geometry Orbital Curves on White (Frame 19) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
      >
        <circle cx="940" cy="240" r="240" stroke="#04060C" strokeWidth="1" />
        <circle cx="940" cy="240" r="168" stroke="#1B42FF" strokeWidth="1.2" strokeDasharray="4 6" />
        <line x1="0" y1="410" x2="1200" y2="75" stroke="#04060C" strokeWidth="0.9" />
      </svg>

      <div className="f-container relative z-10">
        <header className="flex flex-col justify-between gap-6 border-b border-[var(--line-light)] pb-9 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <FoundationCipherSVG text="DOCTRINE" height={15} className="text-[var(--void)]" />
              <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--cobalt)] uppercase">
                ACT III // CAPABILITIES
              </span>
            </div>
            <h2
              id="doctrine-heading"
              className="font-display text-[var(--text-h2)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--void)] uppercase"
            >
              <CipherText
                text="THREE PILLARS OF EXECUTION"
                calmFx={calmFx}
                onStep={() => foundationAudio.cipherStep()}
              />
            </h2>
          </div>

          <p className="max-w-md text-[var(--text-body)] leading-relaxed text-[#2A3245]">
            Direct engineering partnerships with zero agency layers. Scoped cleanly, instrumented
            for uptime, and built to outlast hype cycles.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DOCTRINE_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="group relative flex flex-col justify-between border border-[var(--line-light-strong)] bg-[rgba(255,255,255,0.86)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--cobalt)] hover:shadow-[0_18px_42px_rgba(27,66,255,0.12)]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--cobalt)] uppercase">
                      {pillar.roman} // {pillar.cipher}
                    </p>
                    <p className="font-mono-tech mt-1 text-[10px] tracking-[0.14em] text-[#5B667E] uppercase">
                      CADENCE: {pillar.cadence}
                    </p>
                  </div>
                  <KleinSigilTile
                    variant={pillar.sigilVariant}
                    size={42}
                    className="-rotate-6 group-hover:rotate-0"
                  />
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold tracking-[-0.025em] text-[var(--void)] uppercase">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#2C354A]">
                  {pillar.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--line-light)] pt-5">
                  {pillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#141A29]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--cobalt)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[var(--line-light)] pt-4">
                <span className="font-mono-tech text-[10.5px] font-medium tracking-[0.16em] text-[var(--void)] uppercase">
                  {pillar.engagement}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('signal')}
                  className="font-mono-tech cursor-pointer text-[10.5px] font-medium tracking-[0.16em] text-[var(--cobalt)] uppercase hover:underline"
                >
                  INITIATE →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
