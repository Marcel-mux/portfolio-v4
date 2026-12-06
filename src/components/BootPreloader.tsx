import React, { useEffect, useState } from 'react';
import { BOOT_CODE_LINES } from '../data/portfolio';
import { FoundationCipherSVG, YReticles } from './SacredVectors';

interface BootPreloaderProps {
  onEnter: (withAudio: boolean) => void;
}

export const BootPreloader: React.FC<BootPreloaderProps> = ({ onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'exiting'>('loading');

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setPhase('ready');
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const triggerExit = (withAudio: boolean) => {
    if (phase === 'exiting') return;
    setPhase('exiting');
    onEnter(withAudio);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') triggerExit(false);
      if (e.key === 'Enter') triggerExit(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Initialize The Foundation portfolio"
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-[#030A0D] px-6 text-[var(--alabaster)] transition-opacity duration-300 ${
        phase === 'exiting' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Frame 01: Phosphor-cyan CRT scanline backdrop & cascading source code */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(44,242,196,0.28) 0px, rgba(44,242,196,0.28) 1px, transparent 1px, transparent 3px)',
        }}
      />

      {/* Code-filled Monolith Silhouette Mask (Frame 01) */}
      <div className="relative mb-8 flex h-[220px] w-[220px] items-center justify-center sm:h-[260px] sm:w-[260px]">
        <div
          aria-hidden="true"
          className="relative h-full w-full overflow-hidden border border-[rgba(44,242,196,0.38)] bg-[rgba(4,16,20,0.85)]"
          style={{
            clipPath: 'polygon(50% 0%, 84% 18%, 100% 50%, 84% 82%, 50% 100%, 16% 82%, 0% 50%, 16% 18%)',
          }}
        >
          <div className="code-stream-anim font-mono-tech select-none whitespace-pre p-3 text-[10px] leading-[1.45] text-[var(--phosphor)] opacity-85">
            {[...BOOT_CODE_LINES, ...BOOT_CODE_LINES].join('\n')}
          </div>
          {/* Magenta/Cobalt bit-corruption blocks (Frame 01) */}
          <span className="absolute top-[28%] left-[18%] h-3 w-8 bg-[var(--rgb-m)] opacity-70 mix-blend-screen" />
          <span className="absolute top-[56%] right-[16%] h-2.5 w-11 bg-[var(--cobalt)] opacity-80 mix-blend-screen" />
          <span className="absolute bottom-[24%] left-[34%] h-2 w-6 bg-[var(--stark)] opacity-85" />
        </div>

        {/* Crisp white Vesica overlay */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M110 14 C156 62 156 158 110 206 C64 158 64 62 110 14 Z"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            opacity="0.85"
          />
          <circle cx="110" cy="110" r="42" stroke="#2CF2C4" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="110" y1="6" x2="110" y2="214" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.6" />
        </svg>
        <YReticles color="#2CF2C4" />
      </div>

      {/* Telemetry Readout */}
      <div className="relative z-10 flex max-w-lg flex-col items-center text-center">
        <FoundationCipherSVG text="FOUNDATION" height={18} className="mb-3 text-[var(--stark)]" />
        <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[var(--phosphor)] uppercase">
          SYNCING SUBSTRATE // {String(progress).padStart(3, '0')}%
        </p>

        <div className="mt-3 h-[2px] w-64 overflow-hidden bg-white/10">
          <div
            className="h-full bg-[var(--phosphor)] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="font-serif-cinema mt-5 text-lg italic text-[var(--silver)] sm:text-xl">
          “Let us inspect the architecture that runs without sleep.”
        </p>

        {/* Opt-in Audio Gate (strictly respects browser autoplay rules) */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => triggerExit(true)}
            className="btn-foundation"
          >
            <span>Initialize With Audio</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            onClick={() => triggerExit(false)}
            className="btn-foundation btn-foundation-ghost"
          >
            <span>Enter Silent</span>
          </button>
        </div>

        <p className="font-mono-tech mt-5 text-[10px] tracking-[0.16em] text-[var(--ash)] uppercase">
          D-PHRYGIAN PROCEDURAL WEB AUDIO · [ENTER] AUDIO · [ESC] SILENT
        </p>
      </div>
    </div>
  );
};
