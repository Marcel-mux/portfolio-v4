import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS, type ProjectItem } from './data/portfolio';
import { foundationAudio } from './audio/FoundationAudio';
import { FoundationCanvas } from './webgl/FoundationCanvas';
import { GlitchBackdrop, type MontageScene } from './components/GlitchBackdrop';
import { BootPreloader } from './components/BootPreloader';
import { CinemaFrame, type ExperienceMode } from './components/CinemaFrame';
import { ImpactCurtain } from './components/ImpactCurtain';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { FoundationMediaPlayer } from './components/FoundationMediaPlayer';
import { ActHero } from './sections/ActHero';
import { ActWork } from './sections/ActWork';
import { ActDoctrine } from './sections/ActDoctrine';
import { ActArchitect } from './sections/ActArchitect';
import { ActSignal } from './sections/ActSignal';

const ACT_IDS = ['hero', 'work', 'doctrine', 'architect', 'signal'] as const;

export const App: React.FC = () => {
  // Show Foundation boot sequence cleanly on initial entry & every page refresh
  const [booted, setBooted] = useState<boolean>(false);
  const [bootExiting, setBootExiting] = useState<boolean>(false);
  const [heroReveal, setHeroReveal] = useState<boolean>(false);

  // Default experience mode: MAXIMAL (Sound ON + FX Full); switchable to MINIMAL (Silence + Calm)
  const [experienceMode, setExperienceMode] = useState<ExperienceMode>('maximal');
  const scanMode = false;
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
  const bootTimersRef = useRef<number[]>([]);

  const clearBootTimers = useCallback(() => {
    bootTimersRef.current.forEach((id) => window.clearTimeout(id));
    bootTimersRef.current = [];
  }, []);

  useEffect(() => clearBootTimers, [clearBootTimers]);

  useEffect(() => {
    if (calmFx && bootExiting) {
      clearBootTimers();
      setMontageScene('eclipse');
      setHeroReveal(true);
    }
  }, [calmFx, bootExiting, clearBootTimers]);

  // Sync HTML data attributes for global CSS scanline / calm-fx states
  useEffect(() => {
    document.documentElement.dataset.scan = String(scanMode);
  }, [scanMode]);

  useEffect(() => {
    document.documentElement.dataset.calm = String(calmFx);
  }, [calmFx]);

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

  // Automatic PV Director's Cut Background Cycling — scoped to Act I (Hero) so reading/typing in Acts IV–V stays uninterrupted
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
      const mode = cycleIdx % 4;
      cycleIdx++;

      if (mode === 0) {
        // ENTROPY Collage + Glitch Text Burst -> Quick Invert Cut (Frames 124923 -> 125319)
        setMontageScene('entropy');
        setGlitchPulse((n) => n + 1);
        foundationAudio.glitchFlicker();

        timers.push(
          window.setTimeout(() => {
            setMontageScene('invert');
            setInvertPulse((n) => n + 1);
            setViewportInvertNonce((n) => n + 1);
          }, 560)
        );
        timers.push(
          window.setTimeout(() => {
            setMontageScene('eclipse');
          }, 790)
        );
      } else if (mode === 1) {
        // KLEIN BLUE Knockout Beat (Frame 124948)
        setMontageScene('klein');
        setKleinPulse((n) => n + 1);
        setViewportKleinNonce((n) => n + 1);
        setGlitchPulse((n) => n + 1);
        foundationAudio.glitchFlicker();

        timers.push(
          window.setTimeout(() => {
            setMontageScene('eclipse');
          }, 340)
        );
      } else if (mode === 2) {
        // BAYER 4x4 Cobalt Dither Interference (Frame 125040)
        setMontageScene('dither');
        setDitherPulse((n) => n + 1);
        setGlitchPulse((n) => n + 1);
        foundationAudio.glitchFlicker();

        timers.push(
          window.setTimeout(() => {
            setMontageScene('eclipse');
          }, 480)
        );
      } else {
        // Sharp White Negative Invert + Glitch Slice (Frames 124944 & 125319)
        setMontageScene('invert');
        setInvertPulse((n) => n + 1);
        setViewportInvertNonce((n) => n + 1);
        setGlitchPulse((n) => n + 1);
        foundationAudio.glitchFlicker();

        timers.push(
          window.setTimeout(() => {
            setMontageScene('klein');
            setKleinPulse((n) => n + 1);
          }, 190)
        );
        timers.push(
          window.setTimeout(() => {
            setMontageScene('eclipse');
          }, 410)
        );
      }
    };

    // First subtle PV cycle after entrance transition settles so Hero stays alive
    const initialTimer = window.setTimeout(runBeat, 2400);
    const interval = window.setInterval(runBeat, 4400);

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

      if (nextId !== prevActRef.current) {
        prevActRef.current = nextId;
        setActiveAct(nextId);

        if (!calmFx && booted) {
          setViewportInvertNonce((n) => n + 1);
          setInvertPulse((n) => n + 1);
          setGlitchPulse((n) => n + 1);
          if (nextId === 'work') {
            setDitherPulse((n) => n + 1);
            setKleinPulse((n) => n + 1);
            setWorkBreachNonce((n) => n + 1);
          }
          foundationAudio.glitchFlicker();
        }
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measureAct);
    };

    measureAct();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [calmFx, booted]);

  const applyModeAudio = useCallback((mode: ExperienceMode, withClickSfx: boolean) => {
    if (mode === 'maximal') {
      void foundationAudio.enable().then((ok) => {
        if (ok && withClickSfx) foundationAudio.clickLock();
      });
    } else {
      foundationAudio.disable();
    }
  }, []);

  // Arm procedural audio in MAXIMAL mode on initial load (auto-unlocks on first gesture if browser suspends autoplay)
  useEffect(() => {
    applyModeAudio(experienceMode, false);
  }, []);

  // Keyboard shortcut: M toggles MAXIMAL <-> MINIMAL
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === 'm') {
        setExperienceMode((prev) => {
          const next: ExperienceMode = prev === 'maximal' ? 'minimal' : 'maximal';
          applyModeAudio(next, true);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [applyModeAudio]);

  const triggerManualInvertBurst = useCallback(() => {
    if (calmFx) {
      foundationAudio.clickLock();
      return;
    }
    setImpactNonce((n) => n + 1);
    setViewportInvertNonce((n) => n + 1);
    setInvertPulse((n) => n + 1);
    setGlitchPulse((n) => n + 1);
    setShockwaveNonce((n) => n + 1);
    setMontageScene('invert');
    foundationAudio.impactSlash();

    window.setTimeout(() => {
      setMontageScene('klein');
      setKleinPulse((n) => n + 1);
      setViewportKleinNonce((n) => n + 1);
    }, 180);
    window.setTimeout(() => {
      setMontageScene('dither');
      setDitherPulse((n) => n + 1);
    }, 390);
    window.setTimeout(() => {
      setMontageScene('eclipse');
    }, 680);
  }, [calmFx]);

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

  const handleBootExitStart = useCallback(() => {
    clearBootTimers();
    setBootExiting(true);

    if (experienceMode === 'maximal') {
      void foundationAudio.enable();
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (calmFx || reduced) {
      setHeroReveal(true);
      setMontageScene('eclipse');
      return;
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

    // Hero CipherText decode + HUD lock right as center slices open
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

    // Settle cleanly into resting Eclipse right as preloader unmounts
    bootTimersRef.current.push(
      window.setTimeout(() => {
        setMontageScene('eclipse');
      }, 450)
    );
  }, [calmFx, clearBootTimers, experienceMode]);

  const handleEnterBoot = useCallback(() => {
    if (experienceMode === 'maximal') {
      void foundationAudio.enable();
    }
    setHeroReveal(true);
    setBootExiting(false);
    setBooted(true);
  }, [experienceMode]);

  const handleSelectMode = useCallback(
    (nextMode: ExperienceMode) => {
      setExperienceMode(nextMode);
      applyModeAudio(nextMode, true);
    },
    [applyModeAudio]
  );

  const handleNavigate = useCallback(
    (id: string) => {
      foundationAudio.clickLock();
      if (!calmFx) {
        setViewportInvertNonce((n) => n + 1);
        setGlitchPulse((n) => n + 1);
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
      setImpactNonce((n) => n + 1);
      setViewportInvertNonce((n) => n + 1);
      setGlitchPulse((n) => n + 1);
      foundationAudio.impactSlash();
      window.setTimeout(() => {
        setSelectedProject(project);
        foundationAudio.monolithBell();
        try {
          window.history.replaceState(null, '', `#/${project.slug}`);
        } catch {
          // ignore history error
        }
      }, calmFx ? 0 : 105);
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

  const noopQuote = useCallback((_quote: string | null) => {}, []);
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
        scanMode={scanMode}
        calmFx={calmFx}
        paused={!stageLive || Boolean(selectedProject) || (activeAct === 'doctrine' && !scanMode && !bootExiting)}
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
        calmFx={calmFx}
        paused={!stageLive || Boolean(selectedProject) || (activeAct !== 'hero' && !scanMode && !bootExiting)}
        scene={montageScene}
        scanMode={scanMode}
      />

      {/* Global CRT Micro-Scanline & [SCAN MODE] CAD Blueprint Grid */}
      <div className="crt-overlay" aria-hidden="true" />
      <div className="cad-grid-overlay" aria-hidden="true" />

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
          onExitStart={handleBootExitStart}
          onEnter={handleEnterBoot}
        />
      )}

      {/* Top Cinema Header HUD */}
      <CinemaFrame
        activeAct={activeAct}
        experienceMode={experienceMode}
        bootSync={bootSyncActive}
        scrollProgressRef={scrollProgressRef}
        onSelectMode={handleSelectMode}
        onNavigate={handleNavigate}
      />

      <main id="main" className="relative z-10">
        <ActHero
          calmFx={calmFx}
          booted={booted}
          heroReveal={heroReveal}
          bootSync={bootSyncActive}
          onNavigate={handleNavigate}
          onTriggerShockwave={triggerManualInvertBurst}
        />

        <ActWork
          calmFx={calmFx}
          breachNonce={workBreachNonce}
          onOpenProject={handleOpenProject}
          onHoverQuote={noopQuote}
          onFilterSwitch={handleFilterSwitch}
          onConstructStep={handleConstructStep}
        />

        <ActDoctrine calmFx={calmFx} onNavigate={handleNavigate} />

        <ActArchitect calmFx={calmFx} onTriggerPulse={triggerPortraitPulse} />

        <ActSignal
          calmFx={calmFx}
          onScrollTop={() => handleNavigate('hero')}
        />
      </main>

      {/* Arknights: Endfield — The Foundation OST Media Player */}
      <FoundationMediaPlayer
        calmFx={calmFx}
        experienceMode={experienceMode}
        hidden={!booted || Boolean(selectedProject)}
        onEnsureMaximal={() => handleSelectMode('maximal')}
      />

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
