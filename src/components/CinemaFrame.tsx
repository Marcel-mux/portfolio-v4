import React, { useEffect, useState } from 'react';
import { foundationAudio } from '../audio/FoundationAudio';

interface CinemaFrameProps {
  activeAct: string;
  subtitle: string;
  audioEnabled: boolean;
  scanMode: boolean;
  calmFx: boolean;
  scrollProgress: number;
  onToggleAudio: () => void;
  onToggleScan: () => void;
  onToggleCalm: () => void;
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
  subtitle,
  audioEnabled,
  scanMode,
  calmFx,
  scrollProgress,
  onToggleAudio,
  onToggleScan,
  onToggleCalm,
  onTriggerInvertBurst,
  onNavigate,
}) => {
  const [clock, setClock] = useState('--:--:--');
  const [bars, setBars] = useState<[number, number, number, number, number]>([0.2, 0.2, 0.2, 0.2, 0.2]);
  const [menuOpen, setMenuOpen] = useState(false);

  // Live WITA (Asia/Makassar) clock
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Makassar',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Live 5-bar FFT equalizer driven by FoundationAudio AnalyserNode
  useEffect(() => {
    if (!audioEnabled || calmFx) {
      setBars([0.2, 0.2, 0.2, 0.2, 0.2]);
      return;
    }
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      setBars(foundationAudio.getVisualizerBars());
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [audioEnabled, calmFx]);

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

            <button
              type="button"
              onClick={onToggleCalm}
              onMouseEnter={() => foundationAudio.hoverTick()}
              aria-pressed={calmFx}
              title="Toggle Reduced Flash / Calm Motion Safety Mode"
              className={`font-mono-tech hidden cursor-pointer border px-2 py-1 text-[9.5px] tracking-[0.14em] uppercase transition-colors sm:inline-flex ${
                calmFx
                  ? 'border-[var(--ember)] text-[var(--ember)]'
                  : 'border-[var(--line-dark)] text-[var(--ash)] hover:border-[var(--stark)] hover:text-[var(--stark)]'
              }`}
            >
              FX:{calmFx ? 'CALM' : 'FULL'}
            </button>

            <button
              type="button"
              onClick={onToggleAudio}
              onMouseEnter={() => foundationAudio.hoverTick()}
              aria-pressed={audioEnabled}
              title="Toggle Procedural D-Phrygian Audio (Shortcut: M)"
              className={`font-mono-tech flex cursor-pointer items-center gap-1.5 border px-1.5 py-1 text-[9px] tracking-[0.12em] uppercase transition-colors sm:gap-2 sm:px-2.5 sm:text-[9.5px] ${
                audioEnabled
                  ? 'border-[var(--cobalt)] bg-[rgba(27,66,255,0.22)] text-[var(--stark)]'
                  : 'border-[var(--line-dark)] text-[var(--silver)] hover:border-[var(--stark)] hover:text-[var(--stark)]'
              }`}
            >
              <span className="inline-flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                {bars.map((v, i) => (
                  <span
                    key={i}
                    className="w-[2px] bg-[var(--azure)] transition-[height] duration-75"
                    style={{ height: `${Math.round(v * 10)}px` }}
                  />
                ))}
              </span>
              <span className="hidden sm:inline">SND:{audioEnabled ? 'ON' : 'OFF'}</span>
              <span className="sm:hidden">{audioEnabled ? 'ON' : 'OFF'}</span>
            </button>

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
              onClick={onToggleCalm}
              className="font-mono-tech mt-2 border border-[var(--line-dark)] px-3 py-2 text-left text-[11px] tracking-[0.15em] text-[var(--silver)] uppercase"
            >
              VISUAL FX MODE: {calmFx ? 'CALM (NO FLASHES)' : 'FULL DIRECTOR CUT'}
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
            className="absolute top-0 left-0 w-full bg-[var(--cobalt)] transition-all duration-150"
            style={{ height: `${Math.round(scrollProgress * 100)}%` }}
          />
          <span
            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 border border-[var(--stark)] bg-[var(--void)] transition-all duration-150"
            style={{ top: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
        <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[var(--ash)]">
          05
        </span>
      </aside>

      {/* BOTTOM CINEMA LETTERBOX SUBTITLE RAIL (2.35:1 Immersion) */}
      <div
        role="region"
        aria-label="Cinema narrative subtitle"
        className="fixed right-0 bottom-0 left-0 z-50 h-[var(--bar-bot)] border-t border-[var(--line-dark)] bg-[rgba(4,6,12,0.93)] backdrop-blur-md"
      >
        <div className="f-container flex h-full items-center justify-between gap-4">
          <span className="font-mono-tech hidden shrink-0 text-[10px] tracking-[0.15em] text-[var(--ash)] uppercase md:inline">
            IKN <b className="font-normal text-[var(--silver)]">{clock}</b> WITA
          </span>

          <p
            key={subtitle}
            className="font-serif-cinema mx-auto truncate text-center text-[var(--text-subtitle)] italic text-[var(--stark)] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]"
          >
            {subtitle}
          </p>

          <span className="font-mono-tech hidden shrink-0 text-[10px] tracking-[0.15em] text-[var(--ash)] uppercase md:inline">
            ACT 0{currentIdx} // {String(Math.round(scrollProgress * 100)).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </>
  );
};
