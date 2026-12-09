import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { foundationAudio } from '../audio/FoundationAudio';
import { KleinSigilTile, TacticalBrackets } from './SacredVectors';

export type ExperienceMode = 'maximal' | 'minimal';
export type ThemeVariant = 'foundation' | 'cybernetic';

interface CinemaFrameProps {
  activeAct: string;
  experienceMode: ExperienceMode;
  theme: ThemeVariant;
  bootSync?: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  onSelectMode: (mode: ExperienceMode) => void;
  onSelectTheme: (theme: ThemeVariant) => void;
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
  theme,
  bootSync = false,
  scrollProgressRef,
  onSelectMode,
  onSelectTheme,
  onNavigate,
}) => {
  const isMinimal = experienceMode === 'minimal';
  const isCyber = theme === 'cybernetic';
  const audioEnabled = !isMinimal;
  const calmFx = isMinimal;
  const [menuOpen, setMenuOpen] = useState(false);
  const [themePressed, setThemePressed] = useState(false);
  const [modePressed, setModePressed] = useState(false);
  const [navIndicator, setNavIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const barRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const railDotRef = useRef<HTMLSpanElement | null>(null);
  const headerProgressRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const navItemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const prevThemeRef = useRef(theme);
  const prevModeRef = useRef(experienceMode);

  // Measure sliding underline position for box-free desktop navbar links 1-5
  const updateNavIndicator = useCallback(() => {
    const activeEl = navItemRefs.current[activeAct];
    if (!activeEl || activeEl.offsetWidth <= 0) return;
    setNavIndicator({
      left: activeEl.offsetLeft + 8,
      width: Math.max(12, activeEl.offsetWidth - 16),
      ready: true,
    });
  }, [activeAct]);

  useLayoutEffect(() => {
    updateNavIndicator();
  }, [updateNavIndicator, theme]);

  useEffect(() => {
    const navEl = navRef.current;
    const ro = navEl && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateNavIndicator) : null;
    if (navEl && ro) ro.observe(navEl);
    window.addEventListener('resize', updateNavIndicator, { passive: true });
    let cancelled = false;
    document.fonts?.ready
      .then(() => {
        if (!cancelled) updateNavIndicator();
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener('resize', updateNavIndicator);
    };
  }, [updateNavIndicator]);

  // Synced glitch press pulse across keyboard shortcuts (T / M), drawer toggles, and header controls
  useEffect(() => {
    if (prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;
    setThemePressed(true);
    const id = window.setTimeout(() => setThemePressed(false), calmFx ? 60 : 210);
    return () => window.clearTimeout(id);
  }, [theme, calmFx]);

  useEffect(() => {
    if (prevModeRef.current === experienceMode) return;
    prevModeRef.current = experienceMode;
    setModePressed(true);
    const id = window.setTimeout(() => setModePressed(false), calmFx ? 60 : 210);
    return () => window.clearTimeout(id);
  }, [experienceMode, calmFx]);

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

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        foundationAudio.clickLock();
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const currentIdx = Math.max(
    1,
    NAV_ACTS.findIndex((a) => a.id === activeAct) + 1
  );

  return (
    <>
      {/* TOP CINEMA LETTERBOX HEADER */}
      <header
        className={`fixed top-0 right-0 left-0 z-50 h-[var(--bar-top)] border-b border-[var(--line-dark)] bg-[var(--surf-void-95)] sm:bg-[var(--surf-void-92)] sm:backdrop-blur-md ${
          bootSync ? 'hud-boot-sync' : ''
        }`}
      >
        <div className="f-container flex h-full items-center justify-between gap-3">
          {/* Left Brand Identity */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero');
            }}
            onMouseEnter={() => foundationAudio.hoverTick()}
            aria-label="MARCEL-MUX"
            className="group flex shrink-0 items-center gap-2 whitespace-nowrap uppercase"
          >
            <KleinSigilTile variant="eclipse" size={22} className="transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-endfield text-[11px] font-bold tracking-[0.05em] text-[var(--stark)] min-[380px]:hidden">
              MUX
            </span>
            <span className="font-endfield hidden text-[11px] font-bold tracking-[0.05em] text-[var(--stark)] min-[380px]:inline sm:text-xs">
              MARCEL-MUX
            </span>
          </a>

          {/* Center Chapter Navigation (Desktop lg+, box-free sliding theme-aware underline + font glitch) */}
          <nav
            ref={navRef}
            aria-label="Primary sections"
            className="relative hidden items-center gap-1.5 lg:flex xl:gap-3"
          >
            <span
              aria-hidden="true"
              className="nav-slide-line pointer-events-none absolute bottom-0 left-0 h-[2px]"
              style={{
                width: `${navIndicator.width}px`,
                transform: `translate3d(${navIndicator.left}px, 0, 0)`,
                opacity: navIndicator.ready ? 1 : 0,
                transition: calmFx
                  ? 'none'
                  : 'transform 300ms var(--ease-cut), width 240ms var(--ease-cut), opacity 160ms ease, background 200ms ease, box-shadow 200ms ease',
              }}
            />
            {NAV_ACTS.map((act) => {
              const active = activeAct === act.id;
              return (
                <a
                  key={act.id}
                  ref={(el) => {
                    navItemRefs.current[act.id] = el;
                  }}
                  href={`#${act.id}`}
                  aria-current={active ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(act.id);
                  }}
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  className={`font-mono-tech nav-link-glitch relative inline-block whitespace-nowrap px-2 py-1.5 text-[10px] tracking-[0.14em] uppercase ${
                    active
                      ? 'nav-link-active'
                      : 'text-[var(--silver)] hover:text-[var(--stark)]'
                  }`}
                >
                  <span className={`mr-1 ${active ? 'text-[var(--azure)]' : 'opacity-45'}`}>
                    {act.roman}
                  </span>
                  {act.label}
                </a>
              );
            })}
          </nav>

          {/* Right HUD Controls: Box-free Theme Toggle + Mode Toggle + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={() => onSelectTheme(isCyber ? 'foundation' : 'cybernetic')}
              onMouseEnter={() => foundationAudio.hoverTick()}
              aria-pressed={isCyber}
              data-pressed={themePressed ? 'true' : undefined}
              title={`Theme: ${isCyber ? 'Enfield 2.0' : 'The Foundation'} — Click or press T to switch`}
              aria-label={`Switch theme (current: ${isCyber ? 'Enfield 2.0' : 'The Foundation'})`}
              className="font-mono-tech nav-link-glitch inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-1 py-1 text-[9.5px] font-medium tracking-[0.12em] text-[var(--stark)] uppercase hover:text-[var(--azure)]"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-2.5 w-2.5 shrink-0 overflow-hidden border border-[var(--line-dark-strong)]"
              >
                <span className={`h-full w-1/2 ${isCyber ? 'bg-[#E6E8ED]' : 'bg-[#04060C]'}`} />
                <span className={`h-full w-1/2 ${isCyber ? 'bg-[#1A33D6]' : 'bg-[#38B6FF]'}`} />
              </span>
              <span className="sm:hidden">{isCyber ? 'ENF 2.0' : 'FND'}</span>
              <span className="hidden sm:inline">{isCyber ? 'ENFIELD 2.0' : 'THE FOUNDATION'}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectMode(isMinimal ? 'maximal' : 'minimal')}
              onMouseEnter={() => foundationAudio.hoverTick()}
              aria-pressed={!isMinimal}
              data-pressed={modePressed ? 'true' : undefined}
              title={`Mode: ${isMinimal ? 'Minimal (Silence & Calm)' : 'Maximal (Sound ON & FX Full)'} — Click or press M to switch`}
              aria-label={`Switch experience mode (current: ${isMinimal ? 'Minimal' : 'Maximal'})`}
              className={`font-mono-tech nav-link-glitch inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-1 py-1 text-[9.5px] tracking-[0.12em] uppercase ${
                isMinimal
                  ? 'text-[var(--ash)] hover:text-[var(--stark)]'
                  : 'font-medium text-[var(--stark)] hover:text-[var(--azure)]'
              }`}
            >
              <span className="inline-flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      barRefs.current[i] = el;
                    }}
                    className={`w-[2px] transition-[height,background-color] duration-75 ${
                      isMinimal ? 'bg-[var(--ash)]/60' : 'bg-[var(--azure)]'
                    }`}
                    style={{ height: '2px' }}
                  />
                ))}
              </span>
              <span>{isMinimal ? 'MINIMAL' : 'MAXIMAL'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                foundationAudio.clickLock();
                if (!calmFx) foundationAudio.glitchFlicker();
                setMenuOpen((o) => !o);
              }}
              aria-expanded={menuOpen}
              aria-label="Toggle chapter navigation"
              className={`font-mono-tech btn-tactile hud-chamfer-sm flex cursor-pointer items-center gap-1.5 whitespace-nowrap border px-2.5 py-1 text-[9.5px] tracking-[0.12em] uppercase lg:hidden ${
                menuOpen
                  ? 'border-[var(--azure)] bg-[var(--cobalt)] text-[var(--on-accent)] shadow-[0_0_12px_var(--cobalt-glow)]'
                  : 'border-[var(--line-dark-strong)] bg-[var(--surf-abyss-86)] text-[var(--stark)] hover:border-[var(--azure)]'
              }`}
            >
              <span className="relative flex h-2.5 w-3 flex-col items-center justify-center" aria-hidden="true">
                <span
                  className={`absolute h-[1.5px] w-3 bg-current transition-all duration-300 ease-[var(--ease-cut)] ${
                    menuOpen ? 'translate-y-0 rotate-45' : '-translate-y-[3.5px] rotate-0'
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-[var(--azure)] transition-all duration-200 ${
                    menuOpen ? 'w-0 opacity-0' : 'w-2 opacity-100'
                  }`}
                />
                <span
                  className={`absolute h-[1.5px] w-3 bg-current transition-all duration-300 ease-[var(--ease-cut)] ${
                    menuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-[3.5px] rotate-0'
                  }`}
                />
              </span>
              <span>{menuOpen ? 'CLOSE' : 'ACT'}</span>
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

      {/* Mobile Chapter Drawer Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => {
          foundationAudio.clickLock();
          setMenuOpen(false);
        }}
        className={`fixed inset-0 top-[var(--bar-top)] z-[38] bg-[var(--surf-void-55)] backdrop-blur-[2px] transition-opacity duration-250 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Mobile Chapter Drawer (Animated Unfold + Staggered ACT Cascade) */}
      <div
        aria-hidden={!menuOpen}
        className={`hud-grid-dark fixed inset-x-0 top-[var(--bar-top)] z-40 border-b border-[var(--line-dark-strong)] bg-[var(--surf-void-95)] p-5 backdrop-blur-lg transition-[opacity,transform,clip-path,visibility] duration-300 ease-[var(--ease-cut)] lg:hidden ${
          menuOpen
            ? 'visible pointer-events-auto translate-y-0 opacity-100 [clip-path:inset(0_0_0_0)]'
            : 'invisible pointer-events-none -translate-y-2 opacity-0 [clip-path:inset(0_0_100%_0)]'
        }`}
      >
        <TacticalBrackets key={menuOpen ? 'open' : 'closed'} ready={menuOpen} color="var(--azure)" size={8} />
        <nav aria-label="Mobile sections" className="relative z-10 flex flex-col gap-2">
          {NAV_ACTS.map((act, idx) => (
            <button
              key={act.id}
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => {
                setMenuOpen(false);
                onNavigate(act.id);
              }}
              style={{
                transitionDelay: !calmFx && menuOpen ? `${idx * 40}ms` : '0ms',
              }}
              className={`font-mono-tech btn-tactile hud-chamfer-sm flex cursor-pointer items-center justify-between border px-3.5 py-2.5 text-left text-xs tracking-[0.15em] uppercase transition-all duration-300 ease-[var(--ease-cut)] ${
                menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
              } ${
                activeAct === act.id
                  ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--on-accent)] shadow-[0_0_18px_var(--cobalt-glow)]'
                  : 'border-[var(--line-dark)] bg-[var(--surf-abyss-65)] text-[var(--alabaster)] hover:border-[var(--azure)]'
              }`}
            >
              <span>
                ACT {act.roman} // {act.label}
              </span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </button>
          ))}
          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            data-pressed={modePressed ? 'true' : undefined}
            onClick={() => onSelectMode(isMinimal ? 'maximal' : 'minimal')}
            style={{
              transitionDelay: !calmFx && menuOpen ? `${NAV_ACTS.length * 40}ms` : '0ms',
            }}
            className={`font-mono-tech btn-tactile hud-chamfer-sm mt-2 cursor-pointer border px-3.5 py-2 text-left text-[11px] tracking-[0.15em] uppercase transition-all duration-300 ease-[var(--ease-cut)] ${
              menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
            } ${
              isMinimal
                ? 'border-[var(--ember)] bg-[var(--surf-abyss-72)] text-[var(--ember)]'
                : 'border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--stark)]'
            }`}
          >
            MODE: {isMinimal ? 'MINIMAL (SILENCE · CALM)' : 'MAXIMAL (SOUND ON · FX FULL)'}
          </button>
          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            data-pressed={themePressed ? 'true' : undefined}
            onClick={() => onSelectTheme(isCyber ? 'foundation' : 'cybernetic')}
            style={{
              transitionDelay: !calmFx && menuOpen ? `${(NAV_ACTS.length + 1) * 40}ms` : '0ms',
            }}
            className={`font-mono-tech btn-tactile hud-chamfer-sm flex cursor-pointer items-center justify-between border px-3.5 py-2 text-left text-[11px] tracking-[0.15em] uppercase transition-all duration-300 ease-[var(--ease-cut)] ${
              menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
            } ${
              isCyber
                ? 'border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--stark)]'
                : 'border-[var(--line-dark-strong)] bg-[var(--surf-abyss-65)] text-[var(--silver)]'
            }`}
          >
            <span>
              THEME: {isCyber ? 'ENFIELD 2.0 (#E6E8ED)' : 'THE FOUNDATION (#04060C)'}
            </span>
            <span
              aria-hidden="true"
              className="flex items-center gap-1"
            >
              <span className="inline-block h-2.5 w-2.5 border border-white/40 bg-[#04060C]" />
              <span className="inline-block h-2.5 w-2.5 border border-[#383B43]/50 bg-[#E6E8ED]" />
              <span className="inline-block h-2.5 w-2.5 bg-[#A2BDFF]" />
              <span className="inline-block h-2.5 w-2.5 bg-[#1A33D6]" />
            </span>
          </button>
        </nav>
      </div>

      {/* RIGHT VERTICAL ASTROLABE SCROLL PROGRESS RAIL + SCROLL-DOWN CUE (Desktop lg+, inside 44px gutter) */}
      <aside
        aria-label="Section scroll progress"
        className="pointer-events-none fixed top-1/2 right-2 z-40 hidden w-[22px] -translate-y-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span
          aria-hidden="true"
          className="font-mono-tech border border-[var(--line-dark)] bg-[var(--surf-void-88)] px-0.5 py-1.5 text-[8px] tracking-[0.18em] text-[var(--azure)] [writing-mode:vertical-rl] rotate-180"
        >
          SEC·0{currentIdx}
        </span>
        <div aria-hidden="true" className="relative h-32 w-[1.5px] bg-[var(--line-dark)]">
          <div
            ref={railFillRef}
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-[var(--cobalt)] to-[var(--ambient-ice)] shadow-[0_0_8px_var(--cobalt-glow)]"
            style={{ height: '0%' }}
          />
          <span
            ref={railDotRef}
            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[var(--stark)] bg-[var(--void)] shadow-[0_0_6px_var(--ambient-ice)]"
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
              className="h-[74px] w-4 drop-shadow-[0_0_8px_var(--cobalt-glow)]"
              aria-hidden="true"
            >
              {/* Top diamond anchor */}
              <polygon
                points="8,1 11.5,4.5 8,8 4.5,4.5"
                stroke="var(--cobalt-flare)"
                strokeWidth="1.1"
                fill="var(--cobalt)"
              />
              {/* Long vertical telemetry stem */}
              <line
                x1="8"
                y1="10"
                x2="8"
                y2="50"
                stroke="var(--line-dark-strong)"
                strokeWidth="1.2"
              />
              {/* Descending luminous pulse along stem */}
              <rect
                x="7.1"
                y="10"
                width="1.8"
                height="9"
                fill="var(--azure)"
                className="hero-scroll-beam"
              />
              {/* Triple cascading downward chevrons */}
              <path
                d="M3 51 L8 56 L13 51"
                stroke="var(--cobalt-flare)"
                strokeWidth="1.6"
                strokeLinecap="square"
                className="hero-scroll-chevron-1"
              />
              <path
                d="M3 58 L8 63 L13 58"
                stroke="var(--azure)"
                strokeWidth="1.6"
                strokeLinecap="square"
                className="hero-scroll-chevron-2"
              />
              <path
                d="M3 65 L8 70 L13 65"
                stroke="var(--stark)"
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
