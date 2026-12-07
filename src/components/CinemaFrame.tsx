import React, { useEffect, useRef, useState } from 'react';
import { foundationAudio } from '../audio/FoundationAudio';
import { KleinSigilTile } from './SacredVectors';

export type ExperienceMode = 'maximal' | 'minimal';

interface CinemaFrameProps {
  activeAct: string;
  experienceMode: ExperienceMode;
  bootSync?: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  onSelectMode: (mode: ExperienceMode) => void;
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
  bootSync = false,
  scrollProgressRef,
  onSelectMode,
  onNavigate,
}) => {
  const isMinimal = experienceMode === 'minimal';
  const audioEnabled = !isMinimal;
  const calmFx = isMinimal;
  const [menuOpen, setMenuOpen] = useState(false);
  const barRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const railDotRef = useRef<HTMLSpanElement | null>(null);
  const headerProgressRef = useRef<HTMLDivElement | null>(null);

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
        if (headerProgressRef.current) {
          headerProgressRef.current.style.transform = `scaleX(${Math.max(0.005, p)})`;
        }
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
      <header
        className={`hud-grid-dark fixed top-0 right-0 left-0 z-50 h-[var(--bar-top)] border-b border-[var(--line-dark)] bg-[rgba(4,6,12,0.96)] sm:bg-[rgba(4,6,12,0.92)] sm:backdrop-blur-md ${
          bootSync ? 'hud-boot-sync' : ''
        }`}
      >
        <div className="f-container flex h-full items-center justify-between gap-2 sm:gap-3">
          {/* Left Identity Telemetry */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero');
            }}
            onMouseEnter={() => foundationAudio.hoverTick()}
            className="group flex shrink-0 items-center gap-2 whitespace-nowrap uppercase"
          >
            <KleinSigilTile variant="eclipse" size={22} className="transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-endfield text-[11px] font-bold tracking-[0.05em] text-[var(--stark)] sm:hidden">
              FND
            </span>
            <span className="font-endfield hidden text-xs font-bold tracking-[0.05em] text-[var(--stark)] sm:inline">
              FOUNDATION
            </span>
            <span className="font-mono-tech hidden text-[10px] tracking-[0.14em] text-[var(--ash)] xl:inline">
              // MARCEL-MUX
            </span>
          </a>

          {/* Center Chapter Navigation (Desktop lg+, strictly single-line) */}
          <nav aria-label="Primary sections" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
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
                  className={`font-mono-tech relative whitespace-nowrap px-2 py-1 text-[9.5px] tracking-[0.13em] uppercase transition-colors xl:px-2.5 xl:text-[10px] xl:tracking-[0.15em] ${
                    active
                      ? 'hud-chamfer-sm bg-[var(--cobalt)] text-[var(--stark)] shadow-[0_0_14px_rgba(27,66,255,0.45)]'
                      : 'text-[var(--silver)] hover:text-[var(--stark)]'
                  }`}
                >
                  {active ? (
                    <>
                      <span className="text-[var(--azure)]">[</span>
                      <span className="mx-1">{act.roman} {act.label}</span>
                      <span className="text-[var(--azure)]">]</span>
                    </>
                  ) : (
                    <>
                      <span className="opacity-65">{act.roman}</span> {act.label}
                    </>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right HUD Controls: [MINIMAL | MAXIMAL] + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span
              aria-hidden="true"
              className="font-mono-tech hud-chamfer-sm hidden items-center gap-1.5 border border-[var(--line-dark)] bg-[rgba(8,12,23,0.88)] px-2 py-1 text-[9px] tracking-[0.15em] text-[var(--ash)] uppercase xl:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]" />
              <span>ACT·0{currentIdx}</span>
            </span>
            {/* Single Minimal (Silence + Calm) / Maximal (Sound ON + FX Full) Mode Switch */}
            <div
              role="group"
              aria-label="Experience mode switch"
              title="MINIMAL: Silence & Calm · MAXIMAL: Sound ON & FX Full (Shortcut: M)"
              className="hud-chamfer-sm flex items-stretch border border-[var(--line-dark-strong)] bg-[rgba(8,12,23,0.85)]"
            >
              <button
                type="button"
                onClick={() => onSelectMode('minimal')}
                onMouseEnter={() => foundationAudio.hoverTick()}
                aria-pressed={isMinimal}
                className={`font-mono-tech cursor-pointer whitespace-nowrap px-2 py-1 text-[8.5px] tracking-[0.11em] uppercase transition-colors sm:px-2.5 sm:text-[9.5px] sm:tracking-[0.12em] ${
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
                className={`font-mono-tech flex cursor-pointer items-center gap-1 whitespace-nowrap border-l border-[var(--line-dark)] px-2 py-1 text-[8.5px] tracking-[0.11em] uppercase transition-colors sm:gap-1.5 sm:px-2.5 sm:text-[9.5px] sm:tracking-[0.12em] ${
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
              className="font-mono-tech hud-chamfer-sm cursor-pointer whitespace-nowrap border border-[var(--line-dark-strong)] bg-[rgba(8,12,23,0.85)] px-2 py-1 text-[9.5px] tracking-[0.12em] text-[var(--stark)] uppercase transition-colors hover:border-[var(--azure)] lg:hidden"
            >
              {menuOpen ? 'CLOSE' : 'ACT'}
            </button>
          </div>
        </div>
        {/* Hairline Scroll Progress Bar along bottom edge of Cinema Header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden bg-transparent"
        >
          <div
            ref={headerProgressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[var(--cobalt)] via-[var(--azure)] to-[var(--phosphor)] opacity-85"
            style={{ transform: 'scaleX(0.005)' }}
          />
        </div>
      </header>

      {/* Mobile Chapter Drawer */}
      {menuOpen && (
        <div className="hud-grid-dark fixed inset-x-0 top-[var(--bar-top)] z-40 border-b border-[var(--line-dark-strong)] bg-[rgba(4,6,12,0.97)] p-5 backdrop-blur-lg lg:hidden">
          <nav aria-label="Mobile sections" className="flex flex-col gap-2">
            {NAV_ACTS.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate(act.id);
                }}
                className={`font-mono-tech hud-chamfer-sm flex items-center justify-between border px-3.5 py-2.5 text-left text-xs tracking-[0.15em] uppercase transition-colors ${
                  activeAct === act.id
                    ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--stark)]'
                    : 'border-[var(--line-dark)] bg-[rgba(8,12,23,0.65)] text-[var(--alabaster)] hover:border-[var(--azure)]'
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
              className={`font-mono-tech hud-chamfer-sm mt-2 border px-3.5 py-2 text-left text-[11px] tracking-[0.15em] uppercase ${
                isMinimal
                  ? 'border-[var(--ember)] bg-[rgba(212,180,131,0.08)] text-[var(--ember)]'
                  : 'border-[var(--cobalt)] bg-[rgba(27,66,255,0.18)] text-[var(--stark)]'
              }`}
            >
              MODE: {isMinimal ? 'MINIMAL (SILENCE · CALM)' : 'MAXIMAL (SOUND ON · FX FULL)'}
            </button>
          </nav>
        </div>
      )}

      {/* RIGHT VERTICAL ASTROLABE SCROLL PROGRESS RAIL + SCROLL-DOWN CUE (Desktop lg+, inside 44px gutter) */}
      <aside
        aria-label="Section scroll progress"
        className="pointer-events-none fixed top-1/2 right-2 z-40 hidden w-[22px] -translate-y-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span
          aria-hidden="true"
          className="font-mono-tech border border-[var(--line-dark)] bg-[rgba(4,6,12,0.88)] px-0.5 py-1.5 text-[8px] tracking-[0.18em] text-[var(--azure)] [writing-mode:vertical-rl] rotate-180"
        >
          SEC·0{currentIdx}
        </span>
        <div aria-hidden="true" className="relative h-32 w-[1.5px] bg-[var(--line-dark)]">
          <div
            ref={railFillRef}
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-[var(--cobalt)] to-[var(--azure)] shadow-[0_0_8px_var(--cobalt)]"
            style={{ height: '0%' }}
          />
          <span
            ref={railDotRef}
            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[var(--stark)] bg-[var(--void)] shadow-[0_0_6px_var(--azure)]"
            style={{ top: '0%' }}
          />
        </div>
        <span
          aria-hidden="true"
          className="font-mono-tech text-[8.5px] tracking-[0.14em] text-[var(--ash)]"
        >
          05
        </span>

        {/* Foundation Vertical Scroll-Down Cue (pure animated vector below rail, no box/text) */}
        {currentIdx < NAV_ACTS.length && (
          <button
            type="button"
            onClick={() => {
              const nextAct = NAV_ACTS[currentIdx];
              if (nextAct) onNavigate(nextAct.id);
            }}
            onMouseEnter={() => foundationAudio.hoverTick()}
            aria-label={`Scroll down to ${NAV_ACTS[currentIdx]?.label ?? 'next section'}`}
            className="pointer-events-auto group mt-1.5 flex w-full cursor-pointer flex-col items-center py-1 transition-transform duration-200 hover:translate-y-0.5"
          >
            <svg
              viewBox="0 0 16 74"
              fill="none"
              className="h-[74px] w-4 drop-shadow-[0_0_8px_rgba(27,66,255,0.45)]"
              aria-hidden="true"
            >
              {/* Top diamond anchor */}
              <polygon
                points="8,1 11.5,4.5 8,8 4.5,4.5"
                stroke="#38B6FF"
                strokeWidth="1.1"
                fill="#1B42FF"
              />
              {/* Long vertical telemetry stem */}
              <line
                x1="8"
                y1="10"
                x2="8"
                y2="50"
                stroke="rgba(184,194,216,0.38)"
                strokeWidth="1.2"
              />
              {/* Descending luminous pulse along stem */}
              <rect
                x="7.1"
                y="10"
                width="1.8"
                height="9"
                fill="#38B6FF"
                className="hero-scroll-beam"
              />
              {/* Triple cascading downward chevrons */}
              <path
                d="M3 51 L8 56 L13 51"
                stroke="#38B6FF"
                strokeWidth="1.6"
                strokeLinecap="square"
                className="hero-scroll-chevron-1"
              />
              <path
                d="M3 58 L8 63 L13 58"
                stroke="#38B6FF"
                strokeWidth="1.6"
                strokeLinecap="square"
                className="hero-scroll-chevron-2"
              />
              <path
                d="M3 65 L8 70 L13 65"
                stroke="#FFFFFF"
                strokeOpacity="0.88"
                strokeWidth="1.6"
                strokeLinecap="square"
                className="hero-scroll-chevron-3"
              />
            </svg>
          </button>
        )}
      </aside>
    </>
  );
};
