import React, { useEffect, useRef, useState } from 'react';
import { foundationAudio } from '../audio/FoundationAudio';

export type ExperienceMode = 'maximal' | 'minimal';

interface CinemaFrameProps {
  activeAct: string;
  experienceMode: ExperienceMode;
  scanMode: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  onSelectMode: (mode: ExperienceMode) => void;
  onToggleScan: () => void;
  onTriggerInvertBurst: () => void;
  onNavigate: (id: string) => void;
}

const NAV_ACTS = [
  { id: 'hero', roman: 'I', label: 'Monolith' },
  { id: 'work', roman: 'II', label: 'Constructs' },
  { id: 'doctrine', roman: 'III', label: 'Doctrine' },
  { id: 'architect', roman: 'IV', label: 'Architect' },
  { id: 'signal', roman: 'V', label: 'Signal' },
];

export const CinemaFrame: React.FC<CinemaFrameProps> = ({
  activeAct,
  experienceMode,
  scanMode,
  scrollProgressRef,
  onSelectMode,
  onToggleScan,
  onTriggerInvertBurst,
  onNavigate,
}) => {
  const isMinimal = experienceMode === 'minimal';
  const audioEnabled = !isMinimal;
  const calmFx = isMinimal;
  const [menuOpen, setMenuOpen] = useState(false);
  const barRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const railDotRef = useRef<HTMLSpanElement | null>(null);

  // Direct DOM FFT equalizer + vertical scroll rail (0 React re-renders per frame)
  useEffect(() => {
    let raf = 0;
    let lastScroll = -1;
    let lastFftTime = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;

      const p = scrollProgressRef.current;
      if (Math.abs(p - lastScroll) > 0.0015) {
        lastScroll = p;
        const pct = `${Math.round(p * 100)}%`;
        if (railFillRef.current) railFillRef.current.style.height = pct;
        if (railDotRef.current) railDotRef.current.style.top = pct;
      }

      if (audioEnabled && !calmFx && now - lastFftTime >= 42) {
        lastFftTime = now;
        const bars = foundationAudio.getVisualizerBars();
        for (let i = 0; i < 5; i++) {
          const el = barRefs.current[i];
          if (el) el.style.height = `${Math.round(bars[i] * 10)}px`;
        }
      }
    };

    if (!audioEnabled || calmFx) {
      for (let i = 0; i < 5; i++) {
        const el = barRefs.current[i];
        if (el) el.style.height = '2px';
      }
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [audioEnabled, calmFx, scrollProgressRef]);

  const currentIdx = Math.max(
    1,
    NAV_ACTS.findIndex((a) => a.id === activeAct) + 1
  );

  return (
    <>
      {/* TOP CINEMA LETTERBOX HEADER */}
      <header className="fixed top-0 right-0 left-0 z-50 h-[var(--bar-top)] border-b border-[var(--line-dark)] bg-[rgba(4,6,12,0.92)] backdrop-blur-md">
        <div className="f-container flex h-full items-center justify-between gap-3">
          {/* Left Identity Telemetry */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero');
            }}
            onMouseEnter={() => foundationAudio.hoverTick()}
            className="font-mono-tech flex shrink-0 items-center gap-2 text-[10px] tracking-[0.15em] text-[var(--alabaster)] uppercase sm:text-[11px]"
          >
            <span className="inline-block h-2 w-2 bg-[var(--cobalt)] shadow-[0_0_8px_var(--cobalt)]" />
            <span className="font-medium sm:hidden">FND</span>
            <span className="hidden font-medium sm:inline">FOUNDATION</span>
            <span className="hidden text-[var(--ash)] md:inline">// MARCEL-MUX</span>
          </a>

          {/* Center Chapter Navigation (Desktop) */}
          <nav aria-label="Primary sections" className="hidden items-center gap-1 lg:flex">
            {NAV_ACTS.map((act) => {
              const active = activeAct === act.id;
              return (
                <a
                  key={act.id}
                  href={`#${act.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(act.id);
                  }}
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  className={`font-mono-tech px-2.5 py-1 text-[10px] tracking-[0.15em] uppercase transition-colors ${
                    active
                      ? 'bg-[var(--cobalt)] text-[var(--stark)]'
                      : 'text-[var(--silver)] hover:text-[var(--stark)]'
                  }`}
                >
                  <span className="opacity-65">{act.roman}</span> {act.label}
                </a>
              );
            })}
          </nav>

          {/* Right HUD Controls: [INV] [SCAN] [FX] [SND] + Mobile Menu */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={onTriggerInvertBurst}
              onMouseEnter={() => foundationAudio.hoverTick()}
              title="Trigger Negative Invert + Glitch Burst"
              className="font-mono-tech cursor-pointer border border-[var(--line-dark)] px-1.5 py-1 text-[9px] tracking-[0.12em] text-[var(--stark)] uppercase transition-colors hover:border-[var(--stark)] hover:bg-[var(--stark)] hover:text-[var(--void)] sm:px-2 sm:text-[9.5px]"
            >
              INV
            </button>

            <button
              type="button"
              onClick={onToggleScan}
              onMouseEnter={() => foundationAudio.hoverTick()}
              aria-pressed={scanMode}
              title="Toggle Frame 09 Bayer 4x4 Cobalt Dither & CAD Grid"
              className={`font-mono-tech flex cursor-pointer items-center gap-1 border px-1.5 py-1 text-[9px] tracking-[0.12em] uppercase transition-colors sm:gap-1.5 sm:px-2 sm:text-[9.5px] ${
                scanMode
                  ? 'border-[var(--azure)] bg-[var(--cobalt)] text-[var(--stark)]'
                  : 'border-[var(--line-dark)] text-[var(--silver)] hover:border-[var(--stark)] hover:text-[var(--stark)]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  scanMode ? 'bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]' : 'bg-[var(--ash)]'
                }`}
              />
              <span>SCAN</span>
            </button>

            {/* Single Minimal (Silence + Calm) / Maximal (Sound ON + FX Full) Mode Switch */}
            <div
              role="group"
              aria-label="Experience mode switch"
              title="MINIMAL: Silence & Calm · MAXIMAL: Sound ON & FX Full (Shortcut: M)"
              className="flex items-stretch border border-[var(--line-dark)] bg-[rgba(4,6,12,0.72)]"
            >
              <button
                type="button"
                onClick={() => onSelectMode('minimal')}
                onMouseEnter={() => foundationAudio.hoverTick()}
                aria-pressed={isMinimal}
                className={`font-mono-tech cursor-pointer px-1.5 py-1 text-[8.5px] tracking-[0.11em] uppercase transition-colors sm:px-2 sm:text-[9.5px] sm:tracking-[0.12em] ${
                  isMinimal
                    ? 'bg-[var(--ember)] font-semibold text-[var(--void)]'
                    : 'text-[var(--ash)] hover:text-[var(--stark)]'
                }`}
              >
                MINIMAL
              </button>
              <button
                type="button"
                onClick={() => onSelectMode('maximal')}
                onMouseEnter={() => foundationAudio.hoverTick()}
                aria-pressed={!isMinimal}
                className={`font-mono-tech flex cursor-pointer items-center gap-1 border-l border-[var(--line-dark)] px-1.5 py-1 text-[8.5px] tracking-[0.11em] uppercase transition-colors sm:gap-1.5 sm:px-2 sm:text-[9.5px] sm:tracking-[0.12em] ${
                  !isMinimal
                    ? 'bg-[var(--cobalt)] font-semibold text-[var(--stark)]'
                    : 'text-[var(--silver)] hover:text-[var(--stark)]'
                }`}
              >
                <span className="inline-flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      ref={(el) => {
                        barRefs.current[i] = el;
                      }}
                      className="w-[2px] bg-[var(--azure)] transition-[height] duration-75"
                      style={{ height: '2px' }}
                    />
                  ))}
                </span>
                <span>MAXIMAL</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                foundationAudio.clickLock();
                setMenuOpen((o) => !o);
              }}
              aria-expanded={menuOpen}
              aria-label="Toggle chapter navigation"
              className="font-mono-tech border border-[var(--line-dark)] px-1.5 py-1 text-[9.5px] tracking-[0.12em] text-[var(--stark)] uppercase sm:px-2 sm:text-[10px] lg:hidden"
            >
              {menuOpen ? 'CLOSE' : 'ACT'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Chapter Drawer */}
      {menuOpen && (
        <div className="fixed inset-x-0 top-[var(--bar-top)] z-40 border-b border-[var(--line-dark-strong)] bg-[rgba(4,6,12,0.97)] p-5 backdrop-blur-lg lg:hidden">
          <nav aria-label="Mobile sections" className="flex flex-col gap-2">
            {NAV_ACTS.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate(act.id);
                }}
                className={`font-mono-tech flex items-center justify-between border px-3 py-2.5 text-left text-xs tracking-[0.15em] uppercase ${
                  activeAct === act.id
                    ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--stark)]'
                    : 'border-[var(--line-dark)] text-[var(--alabaster)]'
                }`}
              >
                <span>
                  ACT {act.roman} // {act.label}
                </span>
                <span>→</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => onSelectMode(isMinimal ? 'maximal' : 'minimal')}
              className={`font-mono-tech mt-2 border px-3 py-2 text-left text-[11px] tracking-[0.15em] uppercase ${
                isMinimal
                  ? 'border-[var(--ember)] text-[var(--ember)]'
                  : 'border-[var(--cobalt)] bg-[rgba(27,66,255,0.18)] text-[var(--stark)]'
              }`}
            >
              MODE: {isMinimal ? 'MINIMAL (SILENCE · CALM)' : 'MAXIMAL (SOUND ON · FX FULL)'}
            </button>
          </nav>
        </div>
      )}

      {/* RIGHT VERTICAL ASTROLABE SCROLL PROGRESS RAIL (Desktop) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[var(--ash)]">
          0{currentIdx}
        </span>
        <div className="relative h-36 w-[1px] bg-[var(--line-dark)]">
          <div
            ref={railFillRef}
            className="absolute top-0 left-0 w-full bg-[var(--cobalt)]"
            style={{ height: '0%' }}
          />
          <span
            ref={railDotRef}
            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 border border-[var(--stark)] bg-[var(--void)]"
            style={{ top: '0%' }}
          />
        </div>
        <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[var(--ash)]">
          05
        </span>
      </aside>
    </>
  );
};
