import React, { useEffect, useRef, useState } from 'react';
import { HERO_METRICS } from '../data/portfolio';
import { CipherText } from '../components/CipherText';
import { TerminalTypewriter } from '../components/TerminalTypewriter';
import {
  FoundationCipherSVG,
  KleinSigilTile,
  TacticalBrackets,
  YReticles,
} from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

const formatIknTime = (): string =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Makassar',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());

interface ActHeroProps {
  calmFx: boolean;
  booted?: boolean;
  heroReveal?: boolean;
  bootSync?: boolean;
  onNavigate: (id: string) => void;
  onTriggerShockwave: () => void;
}

export const ActHero: React.FC<ActHeroProps> = ({
  calmFx,
  booted = true,
  heroReveal = true,
  bootSync = false,
  onNavigate,
  onTriggerShockwave,
}) => {
  const [clock, setClock] = useState<string>(formatIknTime);
  const sectionRef = useRef<HTMLElement | null>(null);
  const topBarRef = useRef<HTMLDivElement | null>(null);
  const editorialRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const mouseTopRef = useRef<HTMLDivElement | null>(null);
  const mouseEditorialRef = useRef<HTMLDivElement | null>(null);
  const mouseMetricsRef = useRef<HTMLDivElement | null>(null);
  const curtainVeilRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatIknTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Multi-depth scroll parallax & curtain recede as Act II sweeps over Hero
  useEffect(() => {
    const clearStyles = () => {
      [topBarRef.current, editorialRef.current, metricsRef.current].forEach((node) => {
        if (!node) return;
        node.style.transform = '';
        node.style.opacity = '';
      });
      if (curtainVeilRef.current) {
        curtainVeilRef.current.style.opacity = '0';
      }
    };

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (calmFx || reduced) {
      clearStyles();
      return;
    }

    let raf = 0;
    let lastP = -1;

    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;

      const h = Math.max(1, el.offsetHeight);
      const y = Math.max(0, window.scrollY);
      const p = Math.min(1, y / (h * 0.92));

      if (p === 1 && lastP === 1) return;
      lastP = p;

      const clampedY = Math.min(y, h * 0.92);

      if (topBarRef.current) {
        topBarRef.current.style.transform = `translate3d(0, ${Math.round(clampedY * 0.24)}px, 0)`;
        topBarRef.current.style.opacity = `${Math.max(0.12, 1 - p * 0.88).toFixed(3)}`;
      }
      if (editorialRef.current) {
        const scale = 1 - p * 0.055;
        editorialRef.current.style.transform = `translate3d(0, ${Math.round(clampedY * 0.42)}px, 0) scale(${scale.toFixed(4)})`;
        editorialRef.current.style.opacity = `${Math.max(0.1, 1 - p * 0.85).toFixed(3)}`;
      }
      if (metricsRef.current) {
        metricsRef.current.style.transform = `translate3d(0, ${Math.round(clampedY * 0.16)}px, 0)`;
        metricsRef.current.style.opacity = `${Math.max(0, 1 - p * 1.25).toFixed(3)}`;
      }
      if (curtainVeilRef.current) {
        curtainVeilRef.current.style.opacity = `${(p * 0.68).toFixed(3)}`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      clearStyles();
    };
  }, [calmFx]);

  // Calibrated 3D multi-plane parallax:
  // - Desktop (pointer: fine): smooth mouse-driven 3D tilt + depth shift
  // - Mobile (pointer: coarse): touch drag + subtle ambient 3D drift + HTTPS gyroscope + scroll pitch
  useEffect(() => {
    const clearTilt = () => {
      [
        mouseTopRef.current,
        mouseEditorialRef.current,
        mouseMetricsRef.current,
      ].forEach((node) => {
        if (node) node.style.transform = '';
      });
    };

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (calmFx || reduced) {
      clearTilt();
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let scrollPitch = 0;
    let raf = 0;
    let inView = true;
    let touching = false;
    let hasGyro = false;
    let baseBeta: number | null = null;
    let baseGamma: number | null = null;

    const applyTransforms = (x: number, y: number) => {
      if (mouseEditorialRef.current) {
        mouseEditorialRef.current.style.transform = `perspective(1200px) translate3d(${(x * 10).toFixed(2)}px, ${(y * 7).toFixed(2)}px, 0) rotateX(${(-y * 1.8).toFixed(2)}deg) rotateY(${(x * 2.2).toFixed(2)}deg)`;
      }
      if (mouseTopRef.current) {
        mouseTopRef.current.style.transform = `perspective(1200px) translate3d(${(x * 14).toFixed(2)}px, ${(y * 8).toFixed(2)}px, 0) rotateX(${(-y * 1.1).toFixed(2)}deg) rotateY(${(x * 1.4).toFixed(2)}deg)`;
      }
      if (mouseMetricsRef.current) {
        mouseMetricsRef.current.style.transform = `perspective(1200px) translate3d(${(x * 16).toFixed(2)}px, ${(y * 10).toFixed(2)}px, 0) rotateX(${(-y * 1.4).toFixed(2)}deg) rotateY(${(x * 1.6).toFixed(2)}deg)`;
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (document.hidden || !inView) return;

      // Mobile ambient 3D breathing when user isn't touching & no gyro signal is active
      if (!finePointer && !touching && !hasGyro) {
        const t = now * 0.001;
        targetX = Math.sin(t * 0.85) * 0.42;
        targetY = Math.cos(t * 0.65) * 0.34 + scrollPitch;
      } else if (!finePointer && !touching) {
        targetY = Math.max(-1, Math.min(1, targetY + scrollPitch * 0.25));
      }

      curX += (targetX - curX) * 0.085;
      curY += (targetY - curY) * 0.085;

      const settled =
        Math.abs(targetX - curX) < 0.0008 &&
        Math.abs(targetY - curY) < 0.0008;

      if (settled) {
        curX = targetX;
        curY = targetY;
      }

      if (finePointer && Math.abs(curX) < 0.0008 && Math.abs(curY) < 0.0008 && settled) {
        clearTilt();
        return;
      }

      applyTransforms(curX, curY);

      if (!finePointer || !settled) {
        raf = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!raf && inView && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };

    const updateFromClient = (clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      schedule();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer && !touching) return;
      updateFromClient(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      if (!finePointer) return;
      targetX = 0;
      targetY = 0;
      schedule();
    };

    const onTouchStart = (e: TouchEvent) => {
      touching = true;
      const touch = e.touches[0];
      if (touch) updateFromClient(touch.clientX, touch.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touching) return;
      const touch = e.touches[0];
      if (touch) updateFromClient(touch.clientX, touch.clientY);
    };

    const onTouchEnd = () => {
      touching = false;
      if (!hasGyro) {
        targetX = 0;
        targetY = 0;
      }
      schedule();
    };

    const onScrollPitch = () => {
      if (finePointer) return;
      const h = Math.max(1, el.offsetHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.75)));
      scrollPitch = p * 0.55;
      schedule();
    };

    // Optional HTTPS gyroscope tilt on mobile devices
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null || touching) return;
      if (baseGamma === null) baseGamma = e.gamma;
      if (baseBeta === null) baseBeta = e.beta;
      const dx = (e.gamma - baseGamma) / 22;
      const dy = (e.beta - baseBeta) / 22;
      hasGyro = true;
      targetX = Math.max(-1, Math.min(1, dx));
      targetY = Math.max(-1, Math.min(1, dy));
      schedule();
    };

    let gyroAttached = false;
    const attachGyro = () => {
      if (gyroAttached || finePointer || !window.isSecureContext) return;
      gyroAttached = true;
      window.addEventListener('deviceorientation', onOrientation, { passive: true });
    };

    const onFirstTapGyro = () => {
      if (finePointer || !window.isSecureContext) return;
      const DOE = window.DeviceOrientationEvent as
        | (typeof DeviceOrientationEvent & {
            requestPermission?: () => Promise<'granted' | 'denied'>;
          })
        | undefined;
      if (DOE && typeof DOE.requestPermission === 'function') {
        void DOE.requestPermission()
          .then((res) => {
            if (res === 'granted') attachGyro();
          })
          .catch(() => {});
      } else if (DOE) {
        attachGyro();
      }
    };

    if (!finePointer && window.isSecureContext) {
      const DOE = window.DeviceOrientationEvent as
        | (typeof DeviceOrientationEvent & {
            requestPermission?: () => Promise<'granted' | 'denied'>;
          })
        | undefined;
      if (DOE && typeof DOE.requestPermission !== 'function') {
        attachGyro();
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView && !finePointer) schedule();
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    const onVisibility = () => {
      if (!document.hidden && !finePointer && inView) schedule();
    };

    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave, { passive: true });
    if (!finePointer) {
      el.addEventListener('touchstart', onTouchStart, { passive: true });
      el.addEventListener('touchmove', onTouchMove, { passive: true });
      el.addEventListener('touchend', onTouchEnd, { passive: true });
      el.addEventListener('touchcancel', onTouchEnd, { passive: true });
      el.addEventListener('pointerdown', onFirstTapGyro, { passive: true, once: true });
      window.addEventListener('scroll', onScrollPitch, { passive: true });
      schedule();
    }
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('pointerdown', onFirstTapGyro);
      window.removeEventListener('scroll', onScrollPitch);
      if (gyroAttached) window.removeEventListener('deviceorientation', onOrientation);
      if (raf) cancelAnimationFrame(raf);
      clearTilt();
    };
  }, [calmFx]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a, button')) return;
        onTriggerShockwave();
      }}
      className="relative z-10 flex min-h-[calc(100svh-var(--bar-top)-var(--bar-bot))] cursor-crosshair flex-col justify-between overflow-hidden py-6 sm:py-14"
    >
      {/* 4-Corner Viewfinder Reticles (Frames 125340, 125344, 125521) */}
      <YReticles color="rgba(255,255,255,0.72)" />

      {/* Strong responsive contrast scrim so Hero typography punches out cleanly on mobile & desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] bg-[linear-gradient(180deg,rgba(4,6,12,0.72)_0%,rgba(4,6,12,0.58)_45%,rgba(4,6,12,0.84)_100%)] sm:bg-[linear-gradient(90deg,rgba(4,6,12,0.86)_0%,rgba(4,6,12,0.56)_54%,rgba(4,6,12,0.18)_100%)]"
      />

      {/* Top Hero Coordinate Telemetry & Digital Clock */}
      <div ref={topBarRef} className="f-container relative z-10 pt-2 will-change-transform">
        <div ref={mouseTopRef} className="flex items-center justify-between gap-2 will-change-transform">
          <div className="flex items-center gap-2.5">
            <span className="hud-chamfer-sm inline-flex items-center gap-2 border border-[var(--line-dark-strong)] bg-[rgba(4,6,12,0.84)] px-3 py-1 font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--alabaster)] uppercase backdrop-blur-sm sm:px-3.5 sm:text-[10px] sm:tracking-[0.16em]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--phosphor)] shadow-[0_0_7px_var(--phosphor)]" />
              IKN · AVAILABLE
            </span>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="font-mono-tech hidden text-[10px] tracking-[0.16em] text-[var(--silver)] uppercase sm:inline">
              [ 0.9714° S · 116.7056° E ]
            </span>
            <span className="hidden text-[var(--ash)] sm:inline" aria-hidden="true">
              |
            </span>
            <time
              dateTime={clock}
              aria-label={`Local Nusantara time ${clock} WITA`}
              className="hud-chamfer-sm inline-flex items-center gap-2 border border-[var(--line-dark-strong)] bg-[rgba(4,6,12,0.84)] px-3 py-1 font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--stark)] uppercase tabular-nums backdrop-blur-sm sm:px-3.5 sm:text-[10px] sm:tracking-[0.16em]"
            >
              <span className="h-1.5 w-1.5 bg-[var(--cobalt)] shadow-[0_0_7px_var(--cobalt)]" />
              <span>{clock}</span>
              <span className="text-[var(--azure)]">WITA</span>
            </time>
          </div>
        </div>
      </div>

      {/* Main Editorial Monolith Content */}
      <div ref={editorialRef} className="f-container relative z-10 my-auto origin-top py-5 will-change-transform sm:py-8">
        <div ref={mouseEditorialRef} className="will-change-transform">
          <div className={`max-w-5xl ${bootSync ? 'hero-boot-sync' : ''}`}>
          <div className="mb-4 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 sm:mb-5">
            <KleinSigilTile variant="eclipse" size={34} className="-rotate-6" />
            <FoundationCipherSVG
              text="FND-01"
              height={17}
              calmFx={calmFx}
              ready={heroReveal}
              onStep={() => foundationAudio.cipherStep()}
              className="text-[var(--stark)]"
            />
            <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--azure)] uppercase">
              <TerminalTypewriter
                text="ACT I // THE MONOLITH"
                calmFx={calmFx}
                ready={heroReveal}
                delayMs={185}
                onStep={() => foundationAudio.cipherStep()}
              />
            </span>
          </div>

          <h1 className="font-endfield text-[length:var(--text-hero)] leading-[0.96] font-bold tracking-[-0.015em] text-[var(--stark)] uppercase drop-shadow-[0_6px_28px_rgba(4,6,12,0.95)]">
            <span className="glitch-title" data-text="MARCELINO">
              <CipherText
                text="MARCELINO"
                calmFx={calmFx}
                ready={heroReveal}
                onStep={() => foundationAudio.cipherStep()}
              />
            </span>
            <br />
            <span className="glitch-title" data-text="TURANGAN">
              <CipherText
                text="TURANGAN"
                calmFx={calmFx}
                ready={heroReveal}
                onStep={() => foundationAudio.cipherStep()}
              />
            </span>
            <span className="font-serif-cinema mt-3 block text-[length:var(--text-hero-sub)] leading-[1.08] font-medium tracking-[0.01em] text-[var(--alabaster)] normal-case italic drop-shadow-[0_2px_16px_rgba(4,6,12,0.95)]">
              Foundations that run themselves.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[length:var(--text-body)] leading-[1.68] text-[var(--alabaster)]/90 drop-shadow-[0_2px_12px_rgba(4,6,12,0.95)] sm:mt-6">
            Autonomous AI agent gateways, sharp Web/PWA interfaces, and 24/7 self-hosted Linux
            infrastructure. Engineered end-to-end as one direct system.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('work')}
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="btn-foundation invert-interactive"
            >
              <span>Explore Constructs</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('signal')}
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="btn-foundation btn-foundation-ghost invert-interactive"
            >
              <span>Establish Signal</span>
            </button>

            <a
              href="/assets/CV_Marcelino_M_Turangan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="font-mono-tech rgb-hover ml-1 border-b border-[var(--line-dark-strong)] pb-1 text-[11px] tracking-[0.15em] text-[var(--silver)] uppercase transition-colors hover:border-[var(--stark)] hover:text-[var(--stark)]"
            >
              ATS CV (PDF) ↗
            </a>
          </div>
          </div>
        </div>
      </div>

      {/* Bottom Production Telemetry Strip + Mobile Scroll-Down Cue */}
      <div ref={metricsRef} className="f-container relative z-10 pb-4 will-change-transform sm:pb-6 lg:pb-12">
        <div ref={mouseMetricsRef} className="will-change-transform">
          <div className="hud-grid-dark relative grid grid-cols-2 gap-4 border border-[var(--line-dark)] bg-[rgba(4,6,12,0.84)] p-4 backdrop-blur-md sm:grid-cols-4 sm:px-6 sm:py-5">
          <TacticalBrackets ready={booted} color="var(--azure)" size={8} />
          {HERO_METRICS.map((m, idx) => (
            <div
              key={m.label}
              className="border-l border-[var(--line-dark)] pl-3.5 first:border-l-0 first:pl-0 max-sm:odd:border-l-0 max-sm:odd:pl-0"
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-2xl leading-none font-bold tracking-[-0.02em] text-[var(--stark)] tabular-nums sm:text-3xl">
                  {m.value}
                </p>
                <span className="font-mono-tech hidden text-[8.5px] tracking-[0.16em] text-[var(--azure)]/75 sm:inline">
                  [0{idx + 1}]
                </span>
              </div>
              <p className="font-mono-tech mt-2 text-[10px] leading-none tracking-[0.16em] text-[var(--ash)] uppercase">
                {m.label}
              </p>
            </div>
          ))}
          </div>

          {/* Foundation Tactical Scroll-Down Cue (Mobile/Tablet only; Desktop cue sits under right rail) */}
          <div className="mt-3 flex items-center gap-3 sm:mt-4 lg:hidden">
            <span
              aria-hidden="true"
              className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[var(--line-dark)] to-[var(--azure)]/45"
            />
            <button
              type="button"
              onClick={() => onNavigate('work')}
              onMouseEnter={() => foundationAudio.hoverTick()}
              aria-label="Scroll down to Act II Constructs"
              className="group inline-flex cursor-pointer items-center justify-center px-2 py-1"
            >
              <svg
                viewBox="0 0 16 44"
                fill="none"
                className="h-11 w-4 drop-shadow-[0_0_8px_rgba(27,66,255,0.45)]"
                aria-hidden="true"
              >
                <polygon
                  points="8,1 11,4 8,7 5,4"
                  stroke="#38B6FF"
                  strokeWidth="1.1"
                  fill="#1B42FF"
                />
                <line x1="8" y1="8.5" x2="8" y2="25" stroke="rgba(184,194,216,0.42)" strokeWidth="1.2" />
                <path d="M3 26 L8 31 L13 26" stroke="#38B6FF" strokeWidth="1.6" strokeLinecap="square" className="hero-scroll-chevron-1" />
                <path d="M3 32.5 L8 37.5 L13 32.5" stroke="#38B6FF" strokeWidth="1.6" strokeLinecap="square" className="hero-scroll-chevron-2" />
                <path d="M3 39 L8 44 L13 39" stroke="#FFFFFF" strokeOpacity="0.88" strokeWidth="1.6" strokeLinecap="square" className="hero-scroll-chevron-3" />
              </svg>
            </button>
            <span
              aria-hidden="true"
              className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[var(--line-dark)] to-[var(--azure)]/45"
            />
          </div>
        </div>
      </div>

      {/* Curtain darken veil as Hero recedes behind Act II */}
      <div
        ref={curtainVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15] bg-[var(--void)] opacity-0"
      />
    </section>
  );
};
