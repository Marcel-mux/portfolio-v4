import React, { useCallback, useEffect, useRef, useState } from 'react';
import { foundationAudio } from '../audio/FoundationAudio';
import { MuxBrandLogo } from './SacredVectors';
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';
import { useFocusTrap } from '../hooks/useFocusTrap';

export type ExperienceMode = 'maximal' | 'minimal';
export type ThemeVariant = 'foundation' | 'cybernetic';

interface CinemaFrameProps {
  activeAct: string;
  experienceMode: ExperienceMode;
  soundEnabled: boolean;
  theme: ThemeVariant;
  bootSync?: boolean;
  hideBrandLogo?: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  onSelectMode: (mode: ExperienceMode) => void;
  onToggleSound: () => void;
  onSelectTheme: (theme: ThemeVariant) => void;
  onNavigate: (id: string, opts?: { skipClickSfx?: boolean }) => void;
}

const NAV_ACTS = [
  { id: 'hero', roman: 'I', code: '01', label: 'Monolith' },
  { id: 'work', roman: 'II', code: '02', label: 'Constructs' },
  { id: 'doctrine', roman: 'III', code: '03', label: 'Doctrine' },
  { id: 'architect', roman: 'IV', code: '04', label: 'Architect' },
  { id: 'signal', roman: 'V', code: '05', label: 'Signal' },
];

type DrawerPhase = 'closed' | 'opening' | 'open' | 'closing';

export const CinemaFrame: React.FC<CinemaFrameProps> = ({
  activeAct,
  experienceMode,
  soundEnabled,
  theme,
  bootSync = false,
  hideBrandLogo = false,
  scrollProgressRef,
  onSelectMode,
  onToggleSound,
  onSelectTheme,
  onNavigate,
}) => {
  const isMinimal = experienceMode === 'minimal';
  const isCyber = theme === 'cybernetic';
  const audioEnabled = soundEnabled;
  const calmFx = isMinimal;
  const [drawerPhase, setDrawerPhase] = useState<DrawerPhase>('closed');
  const [selectingRowId, setSelectingRowId] = useState<string | null>(null);
  const [drawerSession, setDrawerSession] = useState(0);
  const [themePressed, setThemePressed] = useState(false);
  const [modePressed, setModePressed] = useState(false);
  const [soundPressed, setSoundPressed] = useState(false);

  const menuOpen = drawerPhase === 'opening' || drawerPhase === 'open';
  const drawerMounted = drawerPhase !== 'closed';

  const navTabs = useSlidingIndicator<HTMLAnchorElement>(activeAct, theme);

  const barRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const railDotRef = useRef<HTMLSpanElement | null>(null);
  const headerProgressRef = useRef<HTMLDivElement | null>(null);
  const drawerDialogRef = useRef<HTMLDivElement | null>(null);
  const prevThemeRef = useRef(theme);
  const prevModeRef = useRef(experienceMode);
  const prevSoundRef = useRef(soundEnabled);
  const drawerTimersRef = useRef<number[]>([]);

  useFocusTrap(drawerDialogRef, menuOpen);

  const clearDrawerTimers = useCallback(() => {
    drawerTimersRef.current.forEach((id) => window.clearTimeout(id));
    drawerTimersRef.current = [];
  }, []);

  useEffect(() => clearDrawerTimers, [clearDrawerTimers]);

  const openDrawer = useCallback(() => {
    clearDrawerTimers();
    setSelectingRowId(null);
    setDrawerSession((s) => s + 1);
    foundationAudio.drawerOpen(theme);
    if (calmFx) {
      setDrawerPhase('open');
      return;
    }
    setDrawerPhase('opening');
    drawerTimersRef.current.push(
      window.setTimeout(() => {
        setDrawerPhase('open');
      }, 420)
    );
  }, [calmFx, clearDrawerTimers, theme]);

  const closeDrawer = useCallback(
    (withCloseSfx = true) => {
      clearDrawerTimers();
      setSelectingRowId(null);
      if (withCloseSfx) {
        foundationAudio.drawerClose(theme);
      }
      if (calmFx) {
        setDrawerPhase('closed');
        return;
      }
      setDrawerPhase('closing');
      drawerTimersRef.current.push(
        window.setTimeout(() => {
          setDrawerPhase('closed');
        }, 280)
      );
    },
    [calmFx, clearDrawerTimers, theme]
  );

  const toggleDrawer = useCallback(() => {
    if (menuOpen) {
      closeDrawer(true);
    } else {
      openDrawer();
    }
  }, [closeDrawer, menuOpen, openDrawer]);

  const selectDrawerAct = useCallback(
    (id: string, idx: number) => {
      if (drawerPhase === 'closing' || selectingRowId) return;
      clearDrawerTimers();
      foundationAudio.drawerRowSelect(idx, theme);
      if (calmFx) {
        setDrawerPhase('closed');
        onNavigate(id, { skipClickSfx: true });
        return;
      }
      setSelectingRowId(id);
      drawerTimersRef.current.push(
        window.setTimeout(() => {
          setSelectingRowId(null);
          onNavigate(id, { skipClickSfx: true });
          setDrawerPhase('closing');
          drawerTimersRef.current.push(
            window.setTimeout(() => {
              setDrawerPhase('closed');
            }, 280)
          );
        }, 190)
      );
    },
    [calmFx, clearDrawerTimers, drawerPhase, onNavigate, selectingRowId, theme]
  );

  // Synced glitch press pulse across keyboard shortcuts (T / M / S), drawer toggles, and header controls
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

  useEffect(() => {
    if (prevSoundRef.current === soundEnabled) return;
    prevSoundRef.current = soundEnabled;
    setSoundPressed(true);
    const id = window.setTimeout(() => setSoundPressed(false), calmFx ? 60 : 210);
    return () => window.clearTimeout(id);
  }, [soundEnabled, calmFx]);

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
        closeDrawer(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeDrawer, menuOpen]);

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
            className="nav-link-glitch group flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-[var(--stark)] uppercase hover:text-[var(--azure)]"
          >
            <MuxBrandLogo
              id="navbar-brand-logo"
              size={22}
              className={`transition-transform duration-300 group-hover:scale-105 ${
                hideBrandLogo ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span className="font-endfield text-[11px] font-bold tracking-[0.05em] min-[380px]:hidden">
              MUX
            </span>
            <span className="font-endfield hidden text-[11px] font-bold tracking-[0.05em] min-[380px]:inline sm:text-xs">
              MARCEL-MUX
            </span>
          </a>

          {/* Center Chapter Navigation (Desktop lg+, box-free sliding theme-aware underline + font glitch) */}
          <nav
            ref={navTabs.containerRef}
            aria-label="Primary sections"
            className="relative hidden items-center gap-1.5 lg:flex xl:gap-3"
          >
            <span
              aria-hidden="true"
              className="nav-slide-line pointer-events-none absolute bottom-0 left-0 h-[2px] will-change-[transform,width]"
              style={{
                width: `${Math.max(12, navTabs.rect.width - 16)}px`,
                transform: `translate3d(${navTabs.rect.left + 8}px, 0, 0)`,
                opacity: navTabs.rect.ready ? 1 : 0,
                transition: calmFx
                  ? 'none'
                  : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), width 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease, background 200ms ease, box-shadow 200ms ease',
              }}
            />
            {NAV_ACTS.map((act) => {
              const active = activeAct === act.id;
              return (
                <a
                  key={act.id}
                  ref={(el) => navTabs.setItemRef(act.id, el)}
                  href={`#${act.id}`}
                  aria-current={active ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(act.id);
                  }}
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  className={`font-mono-tech nav-link-glitch relative inline-flex min-h-[44px] items-center whitespace-nowrap px-2 text-[10px] tracking-[0.14em] uppercase ${
                    active
                      ? 'nav-link-active'
                      : 'text-[var(--silver)] hover:text-[var(--stark)]'
                  }`}
                >
                  <span className={`mr-1 ${active ? 'text-[var(--azure)]' : 'text-[var(--ash)]'}`}>
                    {act.roman}
                  </span>
                  {act.label}
                </a>
              );
            })}
          </nav>

          {/* Right HUD Controls: Theme + Independent Motion FX + Sound Equalizer + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={() => onSelectTheme(isCyber ? 'foundation' : 'cybernetic')}
              onMouseEnter={() => foundationAudio.hoverTick()}
              aria-pressed={isCyber}
              data-pressed={themePressed ? 'true' : undefined}
              title={`Theme: ${isCyber ? 'Enfield 2.0' : 'The Foundation'} (Click or press T to switch)`}
              aria-label={`Switch theme (current: ${isCyber ? 'Enfield 2.0' : 'The Foundation'})`}
              className="font-mono-tech nav-link-glitch inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap px-1.5 text-[9.5px] font-medium tracking-[0.12em] text-[var(--stark)] uppercase hover:text-[var(--azure)]"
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
              <kbd className="hidden text-[8px] text-[var(--ash)] xl:inline">[T]</kbd>
            </button>

            <button
              type="button"
              onClick={() => onSelectMode(isMinimal ? 'maximal' : 'minimal')}
              onMouseEnter={() => foundationAudio.hoverTick()}
              aria-pressed={isMinimal}
              data-pressed={modePressed ? 'true' : undefined}
              title={`Motion & Effects: ${isMinimal ? 'Calm (Static)' : 'Full FX'} (Click or press M to toggle)`}
              aria-label={`Switch visual effects mode (current: ${isMinimal ? 'Calm' : 'Full'})`}
              className={`font-mono-tech nav-link-glitch hidden min-h-[44px] cursor-pointer items-center gap-1 whitespace-nowrap px-1.5 text-[9.5px] tracking-[0.12em] uppercase lg:inline-flex ${
                isMinimal
                  ? 'text-[var(--ash)] hover:text-[var(--stark)]'
                  : 'font-medium text-[var(--stark)] hover:text-[var(--azure)]'
              }`}
            >
              <span>{isMinimal ? 'CALM' : 'FX FULL'}</span>
              <kbd className="hidden text-[8px] text-[var(--ash)] xl:inline">[M]</kbd>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              onMouseEnter={() => foundationAudio.hoverTick()}
              aria-pressed={audioEnabled}
              data-pressed={soundPressed ? 'true' : undefined}
              title={`Audio & OST: ${audioEnabled ? 'ON' : 'MUTED'} (Click or press S to toggle)`}
              aria-label={`Toggle audio engine (current: ${audioEnabled ? 'Sound on' : 'Muted'})`}
              className={`font-mono-tech nav-link-glitch inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap px-1.5 text-[9.5px] tracking-[0.12em] uppercase ${
                !audioEnabled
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
                      !audioEnabled ? 'bg-[var(--ash)]/60' : 'bg-[var(--azure)]'
                    }`}
                    style={{ height: '2px' }}
                  />
                ))}
              </span>
              <span className="sm:hidden">{audioEnabled ? 'SND' : 'OFF'}</span>
              <span className="hidden sm:inline">{audioEnabled ? 'SOUND' : 'MUTED'}</span>
              <kbd className="hidden text-[8px] text-[var(--ash)] xl:inline">[S]</kbd>
            </button>

            <button
              type="button"
              onClick={toggleDrawer}
              aria-expanded={menuOpen}
              aria-label="Toggle chapter navigation"
              className={`font-mono-tech btn-tactile hud-chamfer-sm flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap border px-2.5 text-[9.5px] tracking-[0.12em] uppercase lg:hidden ${
                menuOpen
                  ? 'border-[var(--azure)] bg-[var(--cobalt)] text-[var(--on-accent)]'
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
        {/* Hairline Scroll Progress Bar along bottom edge of Cinema Header (mobile/tablet only; desktop uses right rail) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden bg-transparent lg:hidden"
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
        onClick={() => closeDrawer(true)}
        className={`fixed inset-0 top-[var(--bar-top)] z-[38] bg-[var(--surf-backdrop)] transition-opacity duration-200 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Mobile Chapter Drawer (Floating Chamfered Index + Glitch Slice Unfold & Tear Close) */}
      {drawerMounted && (
        <div
          key={`drawer-${drawerSession}`}
          ref={drawerDialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Chapter Navigation Index"
          className={`fixed top-[calc(var(--bar-top)+10px)] right-3 left-3 z-40 ml-auto max-w-[360px] focus-visible:outline-2 focus-visible:outline-[var(--azure)] sm:right-6 sm:left-auto sm:w-[360px] lg:hidden ${
            drawerPhase === 'closing'
              ? 'drawer-shell-out pointer-events-none'
              : drawerPhase === 'opening'
                ? 'drawer-shell-in'
                : ''
          }`}
        >
          {/* Horizontal Glitch Spark Streaks alongside panel seam during open/close (theme-matched) */}
          {!calmFx && (drawerPhase === 'opening' || drawerPhase === 'closing') && (
            <div aria-hidden="true" className="pointer-events-none absolute -inset-x-5 inset-y-0 z-30 overflow-visible">
              <span
                className={`drawer-spark absolute top-2 right-0 h-[2px] w-16 ${
                  isCyber ? 'bg-[#A2BDFF]' : 'bg-[#00E5FF]'
                }`}
                style={{ animationDelay: '0ms' }}
              />
              <span
                className={`drawer-spark absolute top-7 -right-3 h-[3px] w-24 ${
                  isCyber ? 'bg-[#E6E8ED]' : 'bg-[#FFFFFF]'
                }`}
                style={{ animationDelay: '35ms' }}
              />
              <span
                className={`drawer-spark absolute top-14 -left-2 h-[2px] w-14 ${
                  isCyber ? 'bg-[#1A33D6]' : 'bg-[#1B42FF]'
                }`}
                style={{ animationDelay: '65ms' }}
              />
              <span
                className={`drawer-spark absolute bottom-10 -right-2 h-[2px] w-20 ${
                  isCyber ? 'bg-[#6C74E8]' : 'bg-[#E838F5]'
                }`}
                style={{ animationDelay: '90ms' }}
              />
            </div>
          )}

          <div
            className={`drawer-chamfer-panel relative overflow-hidden border p-4 ${
              isCyber
                ? 'border-[#383B43] bg-[#F4F5F8] text-[#0B0C10] shadow-[0_20px_50px_rgba(11,12,16,0.22)]'
                : 'border-[var(--line-dark-strong)] bg-[#070B14] text-[#F2F4F8] shadow-[0_20px_50px_rgba(4,6,12,0.75)]'
            }`}
          >
            {/* Internal Drawer Header: Theme-specific telemetry + Boxed X */}
            <div
              className={`mb-3 flex items-center justify-between border-b pb-2.5 ${
                isCyber ? 'border-[#383B43]/30' : 'border-white/12'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <MuxBrandLogo size={24} />
                <div className="font-mono-tech leading-tight uppercase">
                  <span
                    className={`block text-[8.5px] tracking-[0.18em] ${
                      isCyber ? 'text-[#1A33D6]' : 'text-[#38B6FF]'
                    }`}
                  >
                    {isCyber ? 'ENFIELD 2.0 // INDEX' : 'THE FOUNDATION // INDEX'}
                  </span>
                  <span
                    className={`mt-0.5 flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.16em] ${
                      isCyber ? 'text-[#0B0C10]' : 'text-white'
                    }`}
                  >
                    <span>MAIN CHAPTERS</span>
                    {isCyber ? (
                      <span aria-hidden="true" className="inline-flex items-center gap-0.5">
                        <span className="h-1.5 w-1.5 border border-[#383B43]/40 bg-[#E6E8ED]" />
                        <span className="h-1.5 w-1.5 bg-[#A2BDFF]" />
                        <span className="h-1.5 w-1.5 bg-[#6C74E8]" />
                        <span className="h-1.5 w-1.5 bg-[#1A33D6]" />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="text-[8px] font-normal tracking-[0.14em] text-[#B8C2D8]"
                      >
                        05 ACTS
                      </span>
                    )}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => closeDrawer(true)}
                aria-label="Close chapter navigation"
                className={`btn-tactile flex h-11 w-11 cursor-pointer items-center justify-center border text-xs font-bold transition-colors ${
                  drawerPhase === 'closing'
                    ? isCyber
                      ? 'border-[#1A33D6] bg-[#1A33D6] text-white'
                      : 'border-[#38B6FF] bg-white text-[#04060C]'
                    : isCyber
                      ? 'border-[#383B43] bg-[#0B0C10] text-[#E6E8ED] hover:border-[#1A33D6] hover:bg-[#1A33D6] hover:text-white'
                      : 'border-white/25 bg-white text-[#04060C] hover:border-[#1B42FF] hover:bg-[#1B42FF] hover:text-white'
                }`}
              >
                ✕
              </button>
            </div>

            <nav aria-label="Mobile sections" className="relative z-10 flex flex-col gap-1.5">
              {NAV_ACTS.map((act, idx) => {
                const isActive = activeAct === act.id;
                const isSelecting = selectingRowId === act.id;
                return (
                  <div
                    key={act.id}
                    className={drawerPhase === 'opening' ? 'drawer-row-anim' : ''}
                    style={{
                      animationDelay: !calmFx && drawerPhase === 'opening' ? `${idx * 42}ms` : '0ms',
                    }}
                  >
                    <button
                      type="button"
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={() => selectDrawerAct(act.id, idx)}
                      className={`font-mono-tech btn-tactile hud-chamfer-sm relative flex min-h-[44px] w-full cursor-pointer items-center justify-between overflow-hidden border px-3.5 py-2.5 text-left text-[11px] tracking-[0.16em] uppercase transition-colors ${
                        isSelecting || isActive
                          ? isCyber
                            ? 'border-[#1A33D6] bg-[#1A33D6] font-semibold text-white'
                            : 'border-[#38B6FF] bg-[#1B42FF] font-semibold text-white'
                          : isCyber
                            ? 'border-[#383B43]/35 bg-white text-[#0B0C10] hover:border-[#1A33D6]'
                            : 'border-white/12 bg-[#0B1120] text-[#E8EDF7] hover:border-[#38B6FF]'
                      }`}
                    >
                      {isSelecting && !calmFx && (
                        <span
                          aria-hidden="true"
                          className="drawer-select-sweep pointer-events-none absolute inset-0 z-0"
                        />
                      )}
                      <span className="relative z-10">
                        <span
                          className={
                            isSelecting || isActive
                              ? isCyber
                                ? 'text-[#DCE5FF]'
                                : 'text-[#E2EBFF]'
                              : isCyber
                                ? 'text-[#5D616D]'
                                : 'text-[#8E929B]'
                          }
                        >
                          {act.code} //
                        </span>{' '}
                        {act.label}
                      </span>
                      <span
                        className={`relative z-10 text-[9px] tracking-[0.14em] ${
                          isSelecting || isActive
                            ? isCyber
                              ? 'text-[#DCE5FF]'
                              : 'text-[#E2EBFF]'
                            : isCyber
                              ? 'text-[#5D616D]'
                              : 'text-[#8E929B]'
                        }`}
                      >
                        {isSelecting
                          ? isCyber
                            ? '#1A33D6'
                            : 'SYNC'
                          : isActive
                            ? isCyber
                              ? `ENF·${act.code}`
                              : `FND·${act.code}`
                            : '→'}
                      </span>
                    </button>
                  </div>
                );
              })}

              {/* Quick Compact Controls: FX Mode, Sound Engine & Theme */}
              <div
                className={`mt-2 space-y-1.5 border-t pt-2 ${
                  isCyber ? 'border-[#383B43]/30' : 'border-white/10'
                } ${drawerPhase === 'opening' ? 'drawer-row-anim' : ''}`}
                style={{
                  animationDelay: !calmFx && drawerPhase === 'opening' ? `${NAV_ACTS.length * 42}ms` : '0ms',
                }}
              >
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    tabIndex={menuOpen ? 0 : -1}
                    data-pressed={modePressed ? 'true' : undefined}
                    onClick={() => onSelectMode(isMinimal ? 'maximal' : 'minimal')}
                    className={`font-mono-tech btn-tactile hud-chamfer-sm min-h-[44px] cursor-pointer border px-2.5 py-2 text-left text-[9.5px] tracking-[0.12em] uppercase ${
                      isCyber
                        ? isMinimal
                          ? 'border-[#1A33D6] bg-[#1A33D6]/12 font-semibold text-[#1A33D6]'
                          : 'border-[#383B43]/40 bg-white text-[#0B0C10] hover:border-[#1A33D6]'
                        : isMinimal
                          ? 'border-[#D4B483]/60 bg-[#18161A] text-[#D4B483]'
                          : 'border-white/15 bg-[#0B1120] text-[#F2F4F8] hover:border-[#38B6FF]'
                    }`}
                  >
                    FX: {isMinimal ? 'CALM' : 'FULL'}
                  </button>
                  <button
                    type="button"
                    tabIndex={menuOpen ? 0 : -1}
                    data-pressed={soundPressed ? 'true' : undefined}
                    onClick={onToggleSound}
                    className={`font-mono-tech btn-tactile hud-chamfer-sm min-h-[44px] cursor-pointer border px-2.5 py-2 text-left text-[9.5px] tracking-[0.12em] uppercase ${
                      isCyber
                        ? soundEnabled
                          ? 'border-[#1A33D6] bg-[#1A33D6] font-semibold text-white'
                          : 'border-[#383B43]/40 bg-white text-[#383B43] hover:border-[#1A33D6]'
                        : soundEnabled
                          ? 'border-[#38B6FF]/60 bg-[#1B42FF]/25 font-semibold text-white'
                          : 'border-white/15 bg-[#0B1120] text-[#8E929B] hover:border-[#38B6FF]'
                    }`}
                  >
                    AUDIO: {soundEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  data-pressed={themePressed ? 'true' : undefined}
                  onClick={() => onSelectTheme(isCyber ? 'foundation' : 'cybernetic')}
                  className={`font-mono-tech btn-tactile hud-chamfer-sm flex min-h-[44px] w-full cursor-pointer items-center justify-between border px-2.5 py-2 text-left text-[9.5px] tracking-[0.12em] uppercase ${
                    isCyber
                      ? 'border-[#383B43]/50 bg-[#E6E8ED] text-[#0B0C10] hover:border-[#1A33D6]'
                      : 'border-white/15 bg-[#0B1120] text-[#E8EDF7] hover:border-[#38B6FF]'
                  }`}
                >
                  <span className="truncate">THEME: {isCyber ? 'ENFIELD 2.0' : 'THE FOUNDATION'}</span>
                  <span
                    aria-hidden="true"
                    className={`ml-1.5 inline-block h-2 w-2 shrink-0 border ${
                      isCyber ? 'border-[#383B43] bg-[#1A33D6]' : 'border-white/40 bg-[#1B42FF]'
                    }`}
                  />
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}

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
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-[var(--cobalt)] to-[var(--ambient-ice)]"
            style={{ height: '0%' }}
          />
          <span
            ref={railDotRef}
            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[var(--stark)] bg-[var(--void)]"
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
            className="pointer-events-auto group mt-1.5 flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center justify-center py-1 transition-transform duration-200 hover:translate-y-0.5"
          >
            <svg
              viewBox="0 0 16 74"
              fill="none"
              className="h-[74px] w-4"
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
