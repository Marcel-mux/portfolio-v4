import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { PROJECTS, type ProjectItem } from './data/portfolio';
import { foundationAudio } from './audio/FoundationAudio';
import { FoundationCanvas } from './webgl/FoundationCanvas';
import { GlitchBackdrop, type MontageScene } from './components/GlitchBackdrop';
import { BootPreloader } from './components/BootPreloader';
import { BootLogoTransfer, type LogoOriginRect } from './components/BootLogoTransfer';
import { CinemaFrame, type ExperienceMode, type ThemeVariant } from './components/CinemaFrame';
import { ImpactCurtain } from './components/ImpactCurtain';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ActHero } from './sections/ActHero';
import { ActWork } from './sections/ActWork';
import { ActDoctrine } from './sections/ActDoctrine';
import { ActArchitect } from './sections/ActArchitect';
import { ActSignal } from './sections/ActSignal';

const ACT_IDS = ['hero', 'work', 'doctrine', 'architect', 'signal'] as const;

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type ViewTransitionDoc = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

const applyThemeDom = (nextTheme: ThemeVariant) => {
  if (nextTheme === 'cybernetic') {
    document.documentElement.dataset.theme = 'cybernetic';
  } else {
    delete document.documentElement.dataset.theme;
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', nextTheme === 'cybernetic' ? '#E6E8ED' : '#04060C');
  }
};

export const App: React.FC = () => {
  // Show Foundation boot sequence cleanly on initial entry & every page refresh
  const [booted, setBooted] = useState<boolean>(false);
  const [bootExiting, setBootExiting] = useState<boolean>(false);
  const [heroReveal, setHeroReveal] = useState<boolean>(false);
  const [logoTransferOrigin, setLogoTransferOrigin] = useState<LogoOriginRect | null>(null);

  // Visual motion preset defaults to MAXIMAL (respects OS reduced-motion); site audio starts opt-in
  const [experienceMode, setExperienceMode] = useState<ExperienceMode>(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'minimal';
    }
    return 'maximal';
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeVariant>(() => {
    if (typeof window === 'undefined') return 'foundation';
    try {
      return localStorage.getItem('foundation-theme') === 'cybernetic'
        ? 'cybernetic'
        : 'foundation';
    } catch {
      return 'foundation';
    }
  });
  const calmFx = experienceMode === 'minimal';

  const [activeAct, setActiveAct] = useState<string>('hero');

  // Director's Cut visual pulse states
  const [montageScene, setMontageScene] = useState<MontageScene>('eclipse');
  const [impactNonce, setImpactNonce] = useState(0);
  const [viewportInvertNonce, setViewportInvertNonce] = useState(0);
  const [viewportKleinNonce, setViewportKleinNonce] = useState(0);
  const [ditherPulse, setDitherPulse] = useState(0);
  const [invertPulse, setInvertPulse] = useState(0);
  const [kleinPulse, setKleinPulse] = useState(0);
  const [glitchPulse, setGlitchPulse] = useState(0);
  const [shockwaveNonce, setShockwaveNonce] = useState(0);
  const [workBreachNonce, setWorkBreachNonce] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);
  const prevActRef = useRef<string>('hero');
  const navLockRef = useRef<{ target: string; until: number } | null>(null);
  const themeRef = useRef<ThemeVariant>(theme);
  const themeVtTokenRef = useRef(0);
  const experienceModeRef = useRef<ExperienceMode>(experienceMode);
  const soundEnabledRef = useRef<boolean>(soundEnabled);
  const bootTimersRef = useRef<number[]>([]);
  const burstTimersRef = useRef<number[]>([]);
  const openProjectTimerRef = useRef<number | null>(null);

  const clearBootTimers = useCallback(() => {
    bootTimersRef.current.forEach((id) => window.clearTimeout(id));
    bootTimersRef.current = [];
  }, []);

  const clearBurstTimers = useCallback(() => {
    burstTimersRef.current.forEach((id) => window.clearTimeout(id));
    burstTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearBootTimers();
      clearBurstTimers();
      if (openProjectTimerRef.current !== null) {
        window.clearTimeout(openProjectTimerRef.current);
        openProjectTimerRef.current = null;
      }
    };
  }, [clearBootTimers, clearBurstTimers]);

  useEffect(() => {
    if (calmFx && bootExiting) {
      clearBootTimers();
      setMontageScene('eclipse');
      setHeroReveal(true);
      setLogoTransferOrigin(null);
    }
  }, [calmFx, bootExiting, clearBootTimers]);

  useEffect(() => {
    experienceModeRef.current = experienceMode;
    document.documentElement.dataset.calm = String(calmFx);
  }, [calmFx, experienceMode]);

  // Delegated Foundation glitch press pulse across all interactive buttons & tabs (0 re-renders)
  useEffect(() => {
    if (calmFx) return;
    const activeTimers = new Map<HTMLElement, number>();
    const selector = '.btn-foundation, .btn-tactile, .btn-tactile-inv, .nav-link-glitch';

    const triggerGlitch = (target: HTMLElement | null) => {
      if (!target || target.hasAttribute('disabled') || target.getAttribute('aria-disabled') === 'true') {
        return;
      }
      const prev = activeTimers.get(target);
      if (prev !== undefined) window.clearTimeout(prev);
      delete target.dataset.glitchPress;
      void target.offsetWidth;
      target.dataset.glitchPress = 'true';
      const id = window.setTimeout(() => {
        delete target.dataset.glitchPress;
        activeTimers.delete(target);
      }, 210);
      activeTimers.set(target, id);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(selector) ?? null;
      triggerGlitch(el);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(selector) ?? null;
      triggerGlitch(el);
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown, true);
      activeTimers.forEach((id, el) => {
        window.clearTimeout(id);
        delete el.dataset.glitchPress;
      });
      activeTimers.clear();
    };
  }, [calmFx]);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeDom(theme);
    foundationAudio.setThemeTrack(theme);
    try {
      localStorage.setItem('foundation-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Deep-link hash support (#/hermes-cockpit)
  useEffect(() => {
    const syncHash = () => {
      const m = window.location.hash.match(/^#\/([a-z0-9-]+)$/i);
      if (m) {
        const found = PROJECTS.find((p) => p.slug === m[1]);
        if (found) setSelectedProject(found);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  // Subtle background WebGL ambient scene cycle scoped to Act I (avoids intrusive full-screen strobe flashes)
  useEffect(() => {
    if (bootExiting) return;
    if (!booted || calmFx || selectedProject || activeAct !== 'hero') {
      setMontageScene('eclipse');
      return;
    }

    const timers: number[] = [];
    let cycleIdx = 0;

    const runBeat = () => {
      if (document.hidden) return;
      const mode = cycleIdx % 3;
      cycleIdx++;

      if (mode === 0) {
        setMontageScene('entropy');
        setGlitchPulse((n) => n + 1);
        timers.push(
          window.setTimeout(() => {
            setMontageScene('eclipse');
          }, 520)
        );
      } else if (mode === 1) {
        setMontageScene('dither');
        setDitherPulse((n) => n + 1);
        timers.push(
          window.setTimeout(() => {
            setMontageScene('eclipse');
          }, 420)
        );
      } else {
        setGlitchPulse((n) => n + 1);
      }
    };

    const initialTimer = window.setTimeout(runBeat, 3200);
    const interval = window.setInterval(runBeat, 6400);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [booted, bootExiting, calmFx, selectedProject, activeAct]);

  // Scroll velocity + normalized progress feeding WebGL2 shader & Web Audio LPF
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      const prog = Math.min(1, Math.max(0, y / maxScroll));
      scrollVelocityRef.current = y - lastY;
      lastY = y;
      scrollProgressRef.current = prog;
      foundationAudio.updateScroll(prog);
    };

    const decayVelocity = () => {
      raf = requestAnimationFrame(decayVelocity);
      scrollVelocityRef.current *= 0.86;
      if (Math.abs(scrollVelocityRef.current) < 0.05) scrollVelocityRef.current = 0;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    raf = requestAnimationFrame(decayVelocity);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Deterministic Act detection (handles tall pinned runways like 336svh ActWork) + Signal Breach Cut
  useEffect(() => {
    let raf = 0;

    const measureAct = () => {
      raf = 0;
      const triggerY = window.innerHeight * 0.38;
      let nextId: string = ACT_IDS[0];

      for (const id of ACT_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          nextId = id;
        }
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        nextId = ACT_IDS[ACT_IDS.length - 1];
      }

      const lock = navLockRef.current;
      if (lock) {
        if (performance.now() < lock.until && nextId !== lock.target) {
          return;
        }
        navLockRef.current = null;
      }

      if (nextId !== prevActRef.current) {
        prevActRef.current = nextId;
        setActiveAct(nextId);

        if (!calmFx && booted) {
          setGlitchPulse((n) => n + 1);
          if (nextId === 'work') {
            setDitherPulse((n) => n + 1);
            setWorkBreachNonce((n) => n + 1);
          }
          foundationAudio.glitchFlicker();
        }
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measureAct);
    };

    const releaseNavLock = () => {
      navLockRef.current = null;
    };

    measureAct();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('wheel', releaseNavLock, { passive: true });
    window.addEventListener('touchstart', releaseNavLock, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', releaseNavLock);
      window.removeEventListener('touchstart', releaseNavLock);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [calmFx, booted]);

  const handleSelectMode = useCallback((nextMode: ExperienceMode) => {
    if (nextMode === experienceModeRef.current) return;
    experienceModeRef.current = nextMode;
    setExperienceMode(nextMode);
    foundationAudio.clickLock();
  }, []);

  const handleSetSound = useCallback((next: boolean) => {
    if (next === soundEnabledRef.current) return;
    soundEnabledRef.current = next;
    setSoundEnabled(next);
    if (next) {
      void foundationAudio.enable().then((ok) => {
        if (ok) foundationAudio.clickLock();
      });
    } else {
      foundationAudio.clickLock();
      foundationAudio.disable();
    }
  }, []);

  const handleToggleSound = useCallback(() => {
    handleSetSound(!soundEnabledRef.current);
  }, [handleSetSound]);

  const handleSelectTheme = useCallback(
    (nextTheme: ThemeVariant) => {
      if (nextTheme === themeRef.current) return;
      themeRef.current = nextTheme;
      foundationAudio.clickLock();

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const vtDoc = document as ViewTransitionDoc;

      if (!calmFx && !reduced) {
        foundationAudio.ditherScan();
      }

      if (!calmFx && !reduced && typeof vtDoc.startViewTransition === 'function') {
        const root = document.documentElement;
        root.dataset.themeVt = 'true';

        const token = ++themeVtTokenRef.current;
        const clearVtAttr = () => {
          if (themeVtTokenRef.current === token) {
            delete root.dataset.themeVt;
          }
        };

        try {
          const vt = vtDoc.startViewTransition(() => {
            applyThemeDom(nextTheme);
            flushSync(() => {
              setTheme(nextTheme);
              setInvertPulse((n) => n + 1);
              setDitherPulse((n) => n + 1);
              setGlitchPulse((n) => n + 1);
              setKleinPulse((n) => n + 1);
            });
          });
          vt.ready.then(clearVtAttr, clearVtAttr);
          vt.finished.then(clearVtAttr, clearVtAttr);
          return;
        } catch {
          clearVtAttr();
        }
      }

      setTheme(nextTheme);
      if (!calmFx && !reduced) {
        setInvertPulse((n) => n + 1);
        setViewportInvertNonce((n) => n + 1);
        setDitherPulse((n) => n + 1);
        setGlitchPulse((n) => n + 1);
        setKleinPulse((n) => n + 1);
        setViewportKleinNonce((n) => n + 1);
      }
    },
    [calmFx]
  );

  // Keyboard shortcuts: M toggles FX (MAXIMAL <-> MINIMAL), S toggles Sound, T toggles Theme
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'm') {
        handleSelectMode(experienceModeRef.current === 'maximal' ? 'minimal' : 'maximal');
      } else if (k === 's') {
        handleSetSound(!soundEnabledRef.current);
      } else if (k === 't') {
        handleSelectTheme(themeRef.current === 'foundation' ? 'cybernetic' : 'foundation');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleSelectMode, handleSelectTheme, handleSetSound]);

  const triggerManualInvertBurst = useCallback(() => {
    if (calmFx) {
      foundationAudio.clickLock();
      return;
    }
    clearBurstTimers();
    setImpactNonce((n) => n + 1);
    setViewportInvertNonce((n) => n + 1);
    setInvertPulse((n) => n + 1);
    setGlitchPulse((n) => n + 1);
    setShockwaveNonce((n) => n + 1);
    setMontageScene('invert');
    foundationAudio.impactSlash();

    burstTimersRef.current.push(
      window.setTimeout(() => {
        setMontageScene('klein');
        setKleinPulse((n) => n + 1);
        setViewportKleinNonce((n) => n + 1);
      }, 180),
      window.setTimeout(() => {
        setMontageScene('dither');
        setDitherPulse((n) => n + 1);
      }, 390),
      window.setTimeout(() => {
        setMontageScene('eclipse');
      }, 680)
    );
  }, [calmFx, clearBurstTimers]);

  const triggerPortraitPulse = useCallback(() => {
    if (calmFx) {
      foundationAudio.clickLock();
      return;
    }
    setViewportInvertNonce((n) => n + 1);
    setInvertPulse((n) => n + 1);
    setKleinPulse((n) => n + 1);
    setGlitchPulse((n) => n + 1);
    setShockwaveNonce((n) => n + 1);
    foundationAudio.impactSlash();
  }, [calmFx]);

  const handleBootExitStart = useCallback((originRect?: LogoOriginRect) => {
    clearBootTimers();
    setBootExiting(true);

    if (soundEnabledRef.current) {
      void foundationAudio.enable();
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (calmFx || reduced) {
      setHeroReveal(true);
      setMontageScene('eclipse');
      setLogoTransferOrigin(null);
      return;
    }

    if (originRect) {
      setLogoTransferOrigin(originRect);
    }

    // Beat 1 (0ms): Wake WebGL + GlitchBackdrop into ENTROPY signal tear
    setMontageScene('entropy');
    setGlitchPulse((n) => n + 1);
    setDitherPulse((n) => n + 1);
    foundationAudio.glitchFlicker();

    // Beat 2 (120ms): Full-viewport negative invert cut + shader invert
    bootTimersRef.current.push(
      window.setTimeout(() => {
        setMontageScene('invert');
        setInvertPulse((n) => n + 1);
        setViewportInvertNonce((n) => n + 1);
        setGlitchPulse((n) => n + 1);
        foundationAudio.glitchFlicker();
      }, 120)
    );

    // Trigger HUD & Hero glitch entrance lock as transition lands
    bootTimersRef.current.push(
      window.setTimeout(() => {
        setHeroReveal(true);
      }, 175)
    );

    // Beat 3 (230ms): Klein-Blue knockout + Eclipse radial shockwave + Impact Slash
    bootTimersRef.current.push(
      window.setTimeout(() => {
        setMontageScene('klein');
        setKleinPulse((n) => n + 1);
        setViewportKleinNonce((n) => n + 1);
        setShockwaveNonce((n) => n + 1);
        setGlitchPulse((n) => n + 1);
        foundationAudio.impactSlash();
      }, 230)
    );

    // Beat 4 (340ms): Brief Bayer 4x4 Cobalt Dither scan before crisp settle
    bootTimersRef.current.push(
      window.setTimeout(() => {
        setMontageScene('dither');
        setDitherPulse((n) => n + 1);
      }, 340)
    );

    // Settle cleanly into resting Eclipse right after preloader unmounts
    bootTimersRef.current.push(
      window.setTimeout(() => {
        setMontageScene('eclipse');
      }, 460)
    );
  }, [calmFx, clearBootTimers]);

  const handleEnterBoot = useCallback(() => {
    if (soundEnabledRef.current) {
      void foundationAudio.enable();
    }
    setHeroReveal(true);
    setBootExiting(false);
    setBooted(true);
  }, []);

  const handleLogoTransferComplete = useCallback(() => {
    setLogoTransferOrigin(null);
  }, []);

  const handleNavigate = useCallback(
    (id: string, opts?: { skipClickSfx?: boolean }) => {
      if (!opts?.skipClickSfx) {
        foundationAudio.clickLock();
      }
      if (id !== prevActRef.current) {
        prevActRef.current = id;
        setActiveAct(id);
      }
      if (!calmFx) {
        navLockRef.current = { target: id, until: performance.now() + 950 };
        setGlitchPulse((n) => n + 1);
      } else {
        navLockRef.current = null;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: calmFx ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [calmFx]
  );

  const handleOpenProject = useCallback(
    (project: ProjectItem) => {
      if (openProjectTimerRef.current !== null) {
        window.clearTimeout(openProjectTimerRef.current);
        openProjectTimerRef.current = null;
      }
      setImpactNonce((n) => n + 1);
      setViewportInvertNonce((n) => n + 1);
      setGlitchPulse((n) => n + 1);
      foundationAudio.impactSlash();
      const applyProject = () => {
        openProjectTimerRef.current = null;
        setSelectedProject(project);
        foundationAudio.monolithBell();
        try {
          window.history.replaceState(null, '', `#/${project.slug}`);
        } catch {
          // ignore history error
        }
      };
      if (calmFx) {
        applyProject();
      } else {
        openProjectTimerRef.current = window.setTimeout(applyProject, 105);
      }
    },
    [calmFx]
  );

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (!calmFx) setGlitchPulse((n) => n + 1);
    try {
      window.history.replaceState(null, '', window.location.pathname);
    } catch {
      // ignore
    }
  }, [calmFx]);

  const handleConstructStep = useCallback(() => {
    setGlitchPulse((n) => n + 1);
  }, []);

  const handleFilterSwitch = useCallback(() => {
    setDitherPulse((n) => n + 1);
    setGlitchPulse((n) => n + 1);
  }, []);

  const stageLive = booted || bootExiting;
  const bootSyncActive = heroReveal && !calmFx;

  return (
    <>
      <a
        href="#main"
        className="font-mono-tech sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[var(--cobalt)] focus:px-3 focus:py-2 focus:text-xs focus:text-white"
      >
        Skip to content
      </a>

      {/* Raw WebGL2 Orbital Eclipse Monolith + Invert + Klein Knockout + Bayer 4x4 Dither + Glitch Tears */}
      <FoundationCanvas
        theme={theme}
        calmFx={calmFx}
        paused={!stageLive || Boolean(selectedProject) || (activeAct === 'doctrine' && !bootExiting)}
        ditherPulse={ditherPulse}
        shockwaveNonce={shockwaveNonce}
        invertPulse={invertPulse}
        kleinPulse={kleinPulse}
        glitchPulse={glitchPulse}
        scrollProgressRef={scrollProgressRef}
        scrollVelocityRef={scrollVelocityRef}
      />

      {/* Living Cycling Background Glitching Text, Origami Shards & ENTROPY Reticles */}
      <GlitchBackdrop
        theme={theme}
        calmFx={calmFx}
        paused={!stageLive || Boolean(selectedProject) || (activeAct !== 'hero' && !bootExiting)}
        scene={montageScene}
      />

      {/* Global CRT Micro-Scanline */}
      <div className="crt-overlay" aria-hidden="true" />

      {/* Full-Viewport True Negative Invert & Klein Knockout Pulses */}
      {!calmFx && viewportInvertNonce > 0 && (
        <div key={`inv-${viewportInvertNonce}`} className="viewport-invert-pulse" aria-hidden="true" />
      )}
      {!calmFx && viewportKleinNonce > 0 && (
        <div key={`kln-${viewportKleinNonce}`} className="viewport-klein-pulse" aria-hidden="true" />
      )}

      {/* Frame 05/11 Blinding White + Black Waveform Slash Cut */}
      <ImpactCurtain nonce={impactNonce} calmFx={calmFx} />

      {/* Opening Eclipse Ignition (auto-enters at 100% with glitch slice breach) */}
      {!booted && (
        <BootPreloader
          calmFx={calmFx}
          theme={theme}
          onExitStart={handleBootExitStart}
          onEnter={handleEnterBoot}
        />
      )}

      {/* Top Cinema Header HUD */}
      <CinemaFrame
        activeAct={activeAct}
        experienceMode={experienceMode}
        soundEnabled={soundEnabled}
        theme={theme}
        bootSync={bootSyncActive}
        hideBrandLogo={Boolean(logoTransferOrigin) && !calmFx}
        scrollProgressRef={scrollProgressRef}
        onSelectMode={handleSelectMode}
        onToggleSound={handleToggleSound}
        onSelectTheme={handleSelectTheme}
        onNavigate={handleNavigate}
      />

      {/* MT Boot-to-Navbar Chromatic Glitch Flight */}
      {logoTransferOrigin && !calmFx && (
        <BootLogoTransfer
          originRect={logoTransferOrigin}
          onComplete={handleLogoTransferComplete}
        />
      )}

      <main id="main" tabIndex={-1} className="relative z-10 focus-visible:outline-none">
        <ActHero
          calmFx={calmFx}
          bootSync={bootSyncActive}
          onNavigate={handleNavigate}
          onTriggerShockwave={triggerManualInvertBurst}
        />

        <ActWork
          calmFx={calmFx}
          theme={theme}
          breachNonce={workBreachNonce}
          onOpenProject={handleOpenProject}
          onFilterSwitch={handleFilterSwitch}
          onConstructStep={handleConstructStep}
        />

        <ActDoctrine calmFx={calmFx} onNavigate={handleNavigate} />

        {/* Unified tactical surface across Act IV & Act V */}
        <div className="relative z-10 bg-[var(--surf-void-92)]">
          <ActArchitect
            calmFx={calmFx}
            ready={booted}
            theme={theme}
            soundEnabled={soundEnabled}
            onEnableSound={() => handleSetSound(true)}
            onTriggerPulse={triggerPortraitPulse}
          />

          <ActSignal
            calmFx={calmFx}
            theme={theme}
            onNavigate={handleNavigate}
            onScrollTop={() => handleNavigate('hero')}
          />
        </div>
      </main>

      {/* Fullscreen Case Study Dossier */}
      <CaseStudyDrawer
        project={selectedProject}
        calmFx={calmFx}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
        allProjects={PROJECTS}
      />
    </>
  );
};
