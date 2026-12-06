import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ACT_SUBTITLES, PROJECTS, type ProjectItem } from './data/portfolio';
import { foundationAudio } from './audio/FoundationAudio';
import { FoundationCanvas } from './webgl/FoundationCanvas';
import { GlitchBackdrop, type MontageScene } from './components/GlitchBackdrop';
import { BootPreloader } from './components/BootPreloader';
import { CinemaFrame } from './components/CinemaFrame';
import { ImpactCurtain } from './components/ImpactCurtain';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ActHero } from './sections/ActHero';
import { ActWork } from './sections/ActWork';
import { ActDoctrine } from './sections/ActDoctrine';
import { ActArchitect } from './sections/ActArchitect';
import { ActSignal } from './sections/ActSignal';

const ACT_IDS = ['hero', 'work', 'doctrine', 'architect', 'signal'] as const;

export const App: React.FC = () => {
  const [booted, setBooted] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('fnd-booted') === '1';
    } catch {
      return false;
    }
  });

  const [audioEnabled, setAudioEnabled] = useState(false);
  const [scanMode, setScanMode] = useState(false);
  const [calmFx, setCalmFx] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [activeAct, setActiveAct] = useState<string>('hero');
  const [hoverQuote, setHoverQuote] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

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
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);
  const prevActRef = useRef<string>('hero');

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

    // First subtle PV cycle shortly after entering so it feels alive right away
    const initialTimer = window.setTimeout(runBeat, 1800);
    const interval = window.setInterval(runBeat, 4400);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [booted, calmFx, selectedProject, activeAct]);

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
      setScrollProgress(prog);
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

  // Observe active Act for Cinema Subtitle + crisp Act-crossing Invert/Glitch Cut
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const nextId = visible[0]?.target.id;
        if (nextId && nextId !== prevActRef.current) {
          prevActRef.current = nextId;
          setActiveAct(nextId);
          if (!calmFx && booted) {
            setViewportInvertNonce((n) => n + 1);
            setInvertPulse((n) => n + 1);
            setGlitchPulse((n) => n + 1);
            foundationAudio.glitchFlicker();
          }
        }
      },
      { threshold: [0.22, 0.48, 0.72], rootMargin: '-12% 0px -28% 0px' }
    );

    ACT_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [calmFx, booted]);

  // Keyboard shortcut: M toggles audio
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === 'm') {
        void foundationAudio.toggle().then((next) => setAudioEnabled(next));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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

  const handleEnterBoot = useCallback(async (withAudio: boolean) => {
    try {
      sessionStorage.setItem('fnd-booted', '1');
    } catch {
      // ignore storage errors
    }
    if (withAudio) {
      const ok = await foundationAudio.enable();
      setAudioEnabled(ok);
      if (ok) foundationAudio.impactSlash();
    }
    setImpactNonce((n) => n + 1);
    setViewportInvertNonce((n) => n + 1);
    setGlitchPulse((n) => n + 1);
    setBooted(true);
  }, []);

  const handleToggleAudio = useCallback(async () => {
    const next = await foundationAudio.toggle();
    setAudioEnabled(next);
    if (next) foundationAudio.clickLock();
  }, []);

  const handleToggleScan = useCallback(() => {
    setScanMode((prev) => {
      const next = !prev;
      setGlitchPulse((n) => n + 1);
      foundationAudio.ditherScan();
      return next;
    });
  }, []);

  const handleToggleCalm = useCallback(() => {
    setCalmFx((prev) => !prev);
    foundationAudio.clickLock();
  }, []);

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

  const currentSubtitle = hoverQuote ?? ACT_SUBTITLES[activeAct] ?? ACT_SUBTITLES.hero;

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
        ditherPulse={ditherPulse}
        shockwaveNonce={shockwaveNonce}
        invertPulse={invertPulse}
        kleinPulse={kleinPulse}
        glitchPulse={glitchPulse}
        scrollProgressRef={scrollProgressRef}
        scrollVelocityRef={scrollVelocityRef}
      />

      {/* Living Cycling Background Glitching Text, Origami Shards & ENTROPY Reticles */}
      <GlitchBackdrop calmFx={calmFx} scene={montageScene} scanMode={scanMode} />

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

      {/* Frame 01 Phosphor-Code Silhouette Boot Gate */}
      {!booted && <BootPreloader onEnter={handleEnterBoot} />}

      {/* 2.35:1 Widescreen Cinema Top/Bottom Letterbox HUD & Dynamic Italic Subtitles */}
      <CinemaFrame
        activeAct={activeAct}
        subtitle={currentSubtitle}
        audioEnabled={audioEnabled}
        scanMode={scanMode}
        calmFx={calmFx}
        scrollProgress={scrollProgress}
        onToggleAudio={handleToggleAudio}
        onToggleScan={handleToggleScan}
        onToggleCalm={handleToggleCalm}
        onTriggerInvertBurst={triggerManualInvertBurst}
        onNavigate={handleNavigate}
      />

      <main id="main" className="relative z-10">
        <ActHero
          calmFx={calmFx}
          scene={montageScene}
          onNavigate={handleNavigate}
          onTriggerShockwave={triggerManualInvertBurst}
        />

        <ActWork
          calmFx={calmFx}
          onOpenProject={handleOpenProject}
          onHoverQuote={setHoverQuote}
          onFilterSwitch={handleFilterSwitch}
          onConstructStep={handleConstructStep}
        />

        <ActDoctrine calmFx={calmFx} onNavigate={handleNavigate} />

        <ActArchitect calmFx={calmFx} />

        <ActSignal
          calmFx={calmFx}
          onScrollTop={() => handleNavigate('hero')}
        />
      </main>

      {/* Fullscreen Case Study Dossier */}
      <CaseStudyDrawer
        project={selectedProject}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
        allProjects={PROJECTS}
      />
    </>
  );
};
