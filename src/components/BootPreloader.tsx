import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { LogoOriginRect } from './BootLogoTransfer';
import type { ThemeVariant } from './CinemaFrame';
import { GlitchBackdrop, type MontageScene } from './GlitchBackdrop';
import { MuxBrandLogo, YReticles } from './SacredVectors';

interface BootPreloaderProps {
  calmFx: boolean;
  theme?: ThemeVariant;
  onExitStart?: (originRect?: LogoOriginRect) => void;
  onEnter: () => void;
}

const BOOT_WIDE_VIDEO_SRC = '/assets/video/boot-intro-wide.mp4';
const BOOT_WIDE_POSTER_SRC = '/assets/video/boot-intro-wide-poster.webp';
const BOOT_PORTRAIT_VIDEO_SRC = '/assets/video/boot-intro.mp4';
const BOOT_PORTRAIT_POSTER_SRC = '/assets/video/boot-intro-poster.webp';
const SAFETY_TIMEOUT_MS = 3500;
const FADE_OUT_MS = 260;

const getBootLogoOriginRect = (isWide: boolean): LogoOriginRect => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const srcW = isWide ? 1280 : 720;
  const srcH = isWide ? 720 : 1280;
  const scale = Math.max(vw / srcW, vh / srcH);
  const cx = vw * 0.5 + ((isWide ? 642.8 : 364.2) - srcW * 0.5) * scale;
  const cy = vh * 0.5 + ((isWide ? 348.8 : 620.1) - srcH * 0.5) * scale;
  const glyphH = (isWide ? 129.6 : 175.0) * scale;
  const svgH = glyphH / 0.90625;
  const svgW = svgH * (94 / 64);
  return { left: cx - svgW * 0.5, top: cy - svgH * 0.5, width: svgW, height: svgH };
};

const sceneForBootTime = (t: number): MontageScene => {
  if (t < 0.85) return 'eclipse';
  if (t < 1.48) return 'entropy';
  if (t < 1.79) return 'invert';
  if (t < 2.20) return 'klein';
  return 'eclipse';
};

/**
 * Fullscreen Foundation boot screen pairing the compact MT video mark with live GlitchBackdrop
 * cipher rain, telemetry tokens & origami shards, defaulting to unmuted SFX.
 */
export const BootPreloader: React.FC<BootPreloaderProps> = ({
  calmFx,
  theme = 'foundation',
  onExitStart,
  onEnter,
}) => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const skipMotion = calmFx || prefersReducedMotion;

  const [isWideStage] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= window.innerHeight * 1.15 : true
  );
  const [exiting, setExiting] = useState(false);
  const [bootScene, setBootScene] = useState<MontageScene>('eclipse');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const exitingRef = useRef(false);
  const exitTimerRef = useRef<number>(0);
  const lastSceneRef = useRef<MontageScene>('eclipse');
  const onExitStartRef = useRef(onExitStart);
  const onEnterRef = useRef(onEnter);

  onExitStartRef.current = onExitStart;
  onEnterRef.current = onEnter;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const handleExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.muted = true;
    }
    const origin =
      !skipMotion && typeof window !== 'undefined'
        ? getBootLogoOriginRect(isWideStage)
        : undefined;
    setExiting(true);
    onExitStartRef.current?.(origin);
    exitTimerRef.current = window.setTimeout(() => {
      onEnterRef.current();
    }, skipMotion ? 160 : FADE_OUT_MS);
  }, [skipMotion, isWideStage]);

  useEffect(() => {
    return () => window.clearTimeout(exitTimerRef.current);
  }, []);

  // Calm / reduced-motion: brief static crest fade directly into Hero
  useEffect(() => {
    if (!skipMotion) return;
    const t = window.setTimeout(handleExit, 360);
    return () => window.clearTimeout(t);
  }, [skipMotion, handleExit]);

  // Play with SFX ON by default; unmute invisibly on first gesture if autoplay blocks audio
  useEffect(() => {
    if (skipMotion) return;
    const vid = videoRef.current;
    if (!vid) return;

    let cancelled = false;
    let raf = 0;
    let cleanupUnlock: (() => void) | null = null;

    vid.volume = 0.88;
    vid.muted = false;
    vid.currentTime = 0;

    const syncScene = () => {
      if (cancelled || exitingRef.current) return;
      const nextScene = sceneForBootTime(vid.currentTime || 0);
      if (nextScene !== lastSceneRef.current) {
        lastSceneRef.current = nextScene;
        setBootScene(nextScene);
      }
      raf = window.requestAnimationFrame(syncScene);
    };
    raf = window.requestAnimationFrame(syncScene);

    const bindGestureUnlock = () => {
      const unlock = () => {
        if (cancelled || exitingRef.current) return;
        vid.muted = false;
        vid.volume = 0.88;
        if (vid.paused) {
          void vid.play().catch(() => {});
        }
        cleanupUnlock?.();
      };
      const opts: AddEventListenerOptions = { capture: true, passive: true };
      window.addEventListener('pointerdown', unlock, opts);
      window.addEventListener('keydown', unlock, opts);
      window.addEventListener('touchstart', unlock, opts);
      cleanupUnlock = () => {
        window.removeEventListener('pointerdown', unlock, opts);
        window.removeEventListener('keydown', unlock, opts);
        window.removeEventListener('touchstart', unlock, opts);
        cleanupUnlock = null;
      };
    };

    const startPlayback = async () => {
      try {
        await vid.play();
      } catch {
        if (cancelled) return;
        vid.muted = true;
        bindGestureUnlock();
        try {
          await vid.play();
        } catch {
          // Safety timer below handles exit cleanly
        }
      }
    };

    void startPlayback();

    const safetyId = window.setTimeout(handleExit, SAFETY_TIMEOUT_MS);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf);
      cleanupUnlock?.();
      window.clearTimeout(safetyId);
      vid.pause();
    };
  }, [skipMotion, handleExit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleExit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleExit]);

  const isCalmLight = skipMotion && theme === 'cybernetic';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[80] overflow-hidden transition-opacity duration-300 ${
        isCalmLight ? 'bg-[var(--void)] text-[var(--stark)]' : 'bg-[#04060C] text-[#F2F4F8]'
      } ${exiting ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      {skipMotion ? (
        <div className="flex h-full w-full items-center justify-center">
          <MuxBrandLogo size={48} />
        </div>
      ) : (
        <div className="relative h-full w-full">
          {/* Foundation Obsidian x Klein-Blue ambient illumination behind GlitchBackdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              backgroundColor: '#04060C',
              backgroundImage:
                'radial-gradient(circle at 50% 49%, rgba(27, 66, 255, 0.24) 0%, rgba(56, 182, 255, 0.06) 36%, transparent 74%), linear-gradient(to right, rgba(56, 182, 255, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 182, 255, 0.045) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 72px 72px, 72px 72px',
              backgroundPosition: '50% 50%, calc(50% - 36px) calc(50% - 36px), calc(50% - 36px) calc(50% - 36px)',
            }}
          />

          {/* Website's signature GlitchBackdrop (cipher columns, glitch tokens & scan-slices; no flying shards on boot) */}
          <GlitchBackdrop
            theme="foundation"
            calmFx={calmFx}
            paused={exiting}
            scene={bootScene}
            showShards={false}
            className={bootScene === 'invert' ? 'fixed inset-0 z-[12]' : 'fixed inset-0 z-[5]'}
          />

          {/* Compact centered MT video mark composited with mix-blend-screen so GlitchBackdrop fills viewport */}
          <video
            ref={videoRef}
            src={isWideStage ? BOOT_WIDE_VIDEO_SRC : BOOT_PORTRAIT_VIDEO_SRC}
            poster={isWideStage ? BOOT_WIDE_POSTER_SRC : BOOT_PORTRAIT_POSTER_SRC}
            width={isWideStage ? 1280 : 720}
            height={isWideStage ? 720 : 1280}
            playsInline
            preload="auto"
            aria-label="Marcel-mux animated boot sequence"
            onEnded={handleExit}
            className={`relative z-10 h-full w-full object-cover object-center mix-blend-screen transition-opacity duration-75 ${
              exiting ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Subtle viewport-wide CRT micro-scanline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[13] opacity-[0.07]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 4px)',
            }}
          />

          {/* Fullscreen corner Y-reticles tying into ActHero's exact frame geometry */}
          <YReticles color="rgba(56, 182, 255, 0.40)" />
        </div>
      )}
    </div>
  );
};
