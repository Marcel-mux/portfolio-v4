import React, { useEffect, useRef, useState } from 'react';
import { DOCTRINE_PILLARS } from '../data/portfolio';
import { CipherText } from '../components/CipherText';
import { TerminalTypewriter } from '../components/TerminalTypewriter';
import { FoundationCipherSVG, KleinSigilTile } from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';
import { SlidingIndicator } from '../components/SlidingIndicator';

interface ActDoctrineProps {
  calmFx: boolean;
  onNavigate: (id: string) => void;
}

const THRESHOLDS = [0.0, 0.34, 0.66] as const;

/**
 * ACT III // THE DOCTRINE: Scroll-Pinned Stark Alabaster Polarity Inversion (Frames 16 & 19)
 * Pins inside a 250svh runway and locks in Pillars I -> II -> III sequentially with
 * Foundation Klein-Blue strike flashes, Y-reticles, CipherText decode, and D-Phrygian SFX.
 */
export const ActDoctrine: React.FC<ActDoctrineProps> = ({ calmFx, onNavigate }) => {
  const runwayRef = useRef<HTMLElement | null>(null);
  const barFillRef = useRef<HTMLDivElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const orbitRef = useRef<SVGGElement | null>(null);
  const [unlockedCount, setUnlockedCount] = useState<number>(calmFx ? 3 : 1);
  const lastSoundIdxRef = useRef<number>(-1);
  const jumpLockRef = useRef<{ target: number; until: number } | null>(null);

  // Active card index for compact mobile pinned deck (0, 1, or 2)
  const mobileActiveIdx = Math.min(2, Math.max(0, unlockedCount - 1));
  const activePillarKey = DOCTRINE_PILLARS[mobileActiveIdx]?.index ?? DOCTRINE_PILLARS[0].index;
  const pillarTabs = useSlidingIndicator<HTMLButtonElement>(activePillarKey);
  const pillarBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (calmFx) {
      jumpLockRef.current = null;
      setUnlockedCount(3);
      return;
    }

    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = runwayRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const totalRunway = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(totalRunway, Math.max(0, -rect.top));
      const p = scrolled / totalRunway;

      if (barFillRef.current) {
        barFillRef.current.style.transform = `scaleX(${Math.max(0.01, p)})`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${String(Math.round(p * 100)).padStart(3, '0')}%`;
      }
      if (orbitRef.current) {
        orbitRef.current.style.transform = `rotate(${Math.round(p * 90)}deg)`;
      }

      let nextCount = 0;
      for (let i = 0; i < THRESHOLDS.length; i++) {
        if (p >= THRESHOLDS[i]) nextCount = i + 1;
      }

      const lock = jumpLockRef.current;
      if (lock) {
        if (performance.now() < lock.until && nextCount !== lock.target) {
          return;
        }
        jumpLockRef.current = null;
      }

      setUnlockedCount((prev) => {
        if (nextCount > prev) {
          for (let k = prev; k < nextCount; k++) {
            if (k > lastSoundIdxRef.current) {
              lastSoundIdxRef.current = k;
              foundationAudio.pillarStrike(k);
            }
          }
        } else if (nextCount === 0 && p < 0.05) {
          lastSoundIdxRef.current = -1;
        }
        return nextCount;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    const releaseJumpLock = () => {
      jumpLockRef.current = null;
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('wheel', releaseJumpLock, { passive: true });
    window.addEventListener('touchstart', releaseJumpLock, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', releaseJumpLock);
      window.removeEventListener('touchstart', releaseJumpLock);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [calmFx]);

  // Scroll runway cleanly to the chosen pillar so mobile tab click stays in sync with scroll
  const jumpToPillar = (idx: number) => {
    const targetCount = Math.min(3, Math.max(1, idx + 1));
    jumpLockRef.current = calmFx ? null : { target: targetCount, until: performance.now() + 850 };
    setUnlockedCount(targetCount);
    lastSoundIdxRef.current = idx;
    foundationAudio.clickLock();
    foundationAudio.pillarStrike(idx);

    if (!calmFx && runwayRef.current) {
      const el = runwayRef.current;
      const topAbs = el.getBoundingClientRect().top + window.scrollY;
      const totalRunway = Math.max(1, el.offsetHeight - window.innerHeight);
      const frac = Math.min(0.95, THRESHOLDS[idx] + 0.08);
      window.scrollTo({
        top: Math.round(topAbs + totalRunway * frac),
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      ref={runwayRef}
      id="doctrine"
      aria-labelledby="doctrine-heading"
      className={`act-doctrine-clip relative z-20 scroll-mt-[var(--bar-top)] ${
        calmFx ? 'py-[calc(var(--sec-pad)+28px)]' : 'min-h-[195svh]'
      }`}
    >
      {/* Pinned Sticky Stage */}
      <div
        className={
          calmFx
            ? 'relative'
            : 'sticky top-[var(--bar-top)] flex min-h-[calc(100svh-var(--bar-top)-var(--bar-bot))] flex-col py-5 sm:py-6 xl:h-[calc(100svh-var(--bar-top)-var(--bar-bot))] xl:overflow-hidden'
        }
      >
        {/* Diagonal Stippled Graphic Plane (Frame 16) */}
        <div
          aria-hidden="true"
          className="stipple-plane pointer-events-none absolute top-0 right-0 h-full w-1/2 opacity-55"
          style={{ clipPath: 'polygon(36% 0, 100% 0, 100% 100%, 4% 100%)' }}
        />

        {/* Scroll-Scrubbed Sacred Geometry Orbital Rings (Frame 19) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 500"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        >
          <g
            ref={orbitRef}
            style={{
              transformOrigin: '940px 240px',
              transform: 'rotate(0deg)',
            }}
          >
            <circle cx="940" cy="240" r="240" stroke="var(--inv-ink-strong)" strokeWidth="1" />
            <circle cx="940" cy="240" r="168" stroke="var(--inv-accent)" strokeWidth="1.4" strokeDasharray="6 6" />
            <circle cx="940" cy="72" r="7" fill="var(--inv-accent)" />
          </g>
          <line x1="0" y1="410" x2="1200" y2="75" stroke="var(--inv-ink-strong)" strokeWidth="0.9" />
        </svg>

        <div className="f-container relative z-10 my-auto">
          {/* Header + Live Pinning Telemetry Progress Bar */}
          <header className="flex flex-col justify-between gap-4 border-b border-[var(--inv-line)] pb-4 md:flex-row md:items-end xl:pb-5">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <FoundationCipherSVG
                  text="DOCTRINE"
                  height={14}
                  calmFx={calmFx}
                  accentColor="var(--inv-accent)"
                  onStep={() => foundationAudio.cipherStep()}
                  className="text-[var(--inv-ink-strong)]"
                />
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--inv-accent)] uppercase">
                  <TerminalTypewriter
                    text="ACT III // DOCTRINE"
                    tone="light"
                    calmFx={calmFx}
                    delayMs={160}
                    onStep={() => foundationAudio.cipherStep()}
                  />
                </span>
                {!calmFx && (
                  <span className="font-mono-tech border border-[var(--inv-line-strong)] px-2 py-0.5 text-[9px] tracking-[0.14em] text-[var(--inv-ink-strong)] uppercase">
                    STAGE {unlockedCount}/3
                  </span>
                )}
              </div>
              <h2
                id="doctrine-heading"
                className="font-display text-[clamp(1.6rem,3vw,3.2rem)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--inv-ink-strong)] uppercase"
              >
                <CipherText
                  text="THREE PILLARS OF EXECUTION"
                  calmFx={calmFx}
                  onStep={() => foundationAudio.cipherStep()}
                />
              </h2>
            </div>

            <div className="w-full max-w-xs space-y-2">
              <p className="text-xs leading-relaxed text-[var(--inv-ink-body)] sm:text-sm">
                Direct engineering partnerships with zero agency layers. Scroll to deploy each pillar.
              </p>
              {!calmFx && (
                <div className="flex items-center gap-2">
                  <div className="h-[3px] flex-1 overflow-hidden bg-[var(--inv-progress-track)]">
                    <div
                      ref={barFillRef}
                      className="h-full origin-left bg-[var(--inv-accent)]"
                      style={{ transform: 'scaleX(0.01)' }}
                    />
                  </div>
                  <span
                    ref={pctRef}
                    className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--inv-ink-strong)]"
                  >
                    000%
                  </span>
                </div>
              )}
            </div>
          </header>

          {/* MOBILE PINNED DECK (< lg): Shows locked pillar tabs + active slamming card cleanly in 100svh */}
          {!calmFx && (
            <div className="mt-5 lg:hidden">
              {/* Pillar Progress Tabs with gliding inverse indicator */}
              <div
                ref={pillarTabs.containerRef}
                role="tablist"
                aria-label="Execution pillars"
                className="relative mb-3 grid grid-cols-3 gap-2"
              >
                <SlidingIndicator
                  indicatorRef={pillarTabs.indicatorRef}
                  rect={pillarTabs.rect}
                  calmFx={calmFx}
                  variant="inv"
                  opacityOverride={unlockedCount > 0 && pillarTabs.rect.ready ? 1 : 0}
                />
                {DOCTRINE_PILLARS.map((pillar, idx) => {
                  const locked = unlockedCount > idx;
                  const isCurrent = mobileActiveIdx === idx && unlockedCount > 0;
                  return (
                    <button
                      key={pillar.index}
                      ref={(el) => {
                        pillarTabs.setItemRef(pillar.index, el);
                        pillarBtnRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-controls="doctrine-mobile-panel"
                      onClick={() => jumpToPillar(idx)}
                      onKeyDown={(e) => {
                        let nextIdx: number | null = null;
                        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % DOCTRINE_PILLARS.length;
                        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + DOCTRINE_PILLARS.length) % DOCTRINE_PILLARS.length;
                        else if (e.key === 'Home') nextIdx = 0;
                        else if (e.key === 'End') nextIdx = DOCTRINE_PILLARS.length - 1;
                        if (nextIdx === null) return;
                        e.preventDefault();
                        jumpToPillar(nextIdx);
                        pillarBtnRefs.current[nextIdx]?.focus();
                      }}
                      onMouseEnter={() => foundationAudio.hoverTick()}
                      className={`font-mono-tech hud-chamfer-sm relative z-10 min-h-[44px] cursor-pointer border px-2 py-2 text-left text-[9.5px] tracking-[0.12em] uppercase transition-colors ${
                        isCurrent
                          ? `border-transparent bg-transparent font-semibold text-[var(--on-accent)] ${calmFx ? '' : 'delay-100'}`
                          : locked
                            ? 'border-[var(--inv-line-strong)] bg-transparent text-[var(--inv-ink-strong)] hover:border-[var(--inv-accent)]'
                            : 'border-[var(--inv-line)] bg-transparent text-[var(--inv-ink-muted)] hover:border-[var(--inv-line-strong)]'
                      }`}
                    >
                      {pillar.index} · {locked ? 'ACTIVE' : 'NEXT'}
                    </button>
                  );
                })}
              </div>

              {(() => {
                const pillar = DOCTRINE_PILLARS[mobileActiveIdx];
                const isLocked = unlockedCount > 0;
                return (
                  <article
                    id="doctrine-mobile-panel"
                    key={`mob-${pillar.index}-${isLocked}`}
                    className={`relative border bg-[var(--inv-surface)] px-6 pt-7 pb-8 transition-all duration-300 ${
                      isLocked
                        ? 'border-[var(--inv-accent)] opacity-100 shadow-[0_14px_34px_var(--inv-shadow)]'
                        : 'border-dashed border-[var(--inv-line-strong)] opacity-55'
                    }`}
                  >
                    {isLocked && <span className="pillar-strike-flash" aria-hidden="true" />}

                      <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--inv-accent)] uppercase">
                          {pillar.roman}
                        </p>
                        <p className="font-mono-tech mt-0.5 text-[9.5px] tracking-[0.12em] text-[var(--inv-ink-muted)] uppercase">
                          CADENCE: {pillar.cadence}
                        </p>
                      </div>
                      <KleinSigilTile variant={pillar.sigilVariant} size={34} />
                    </div>

                    <h3 className="font-display mt-4 text-xl font-bold tracking-[-0.02em] text-[var(--inv-ink-strong)] uppercase">
                      {isLocked ? pillar.title : 'SCROLL TO CONTINUE'}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[var(--inv-ink-body)]">{pillar.summary}</p>

                    <ul className="mt-4 space-y-2 border-t border-[var(--inv-line)] pt-3">
                      {pillar.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[var(--inv-ink-strong)]">
                          <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--inv-accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--inv-line)] pt-3">
                      <span className="font-mono-tech text-[10px] font-medium tracking-[0.14em] text-[var(--inv-ink-strong)] uppercase">
                        {pillar.engagement}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('signal')}
                        className="font-mono-tech btn-tactile-inv inline-flex min-h-[44px] cursor-pointer items-center px-2 py-1 text-[10px] font-medium tracking-[0.14em] text-[var(--inv-accent)] uppercase hover:underline"
                      >
                        INITIATE →
                      </button>
                    </div>
                  </article>
                );
              })()}
            </div>
          )}

          {/* DESKTOP 3-COLUMN PINNED GRID (or Calm FX static fallback) */}
          <div className={`mt-5 grid-cols-1 gap-4 lg:grid lg:grid-cols-3 xl:mt-6 xl:gap-5 ${calmFx ? 'grid' : 'hidden'}`}>
            {DOCTRINE_PILLARS.map((pillar, idx) => {
              const locked = calmFx || unlockedCount > idx;
              return (
                <article
                  key={pillar.index}
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  style={{
                    transform: locked ? 'translateY(0px)' : 'translateY(18px)',
                    opacity: locked ? 1 : 0.78,
                    transition: 'transform 420ms cubic-bezier(0.19, 1, 0.22, 1), opacity 340ms ease, border-color 220ms ease, box-shadow 260ms ease',
                  }}
                  className={`group relative flex flex-col justify-between overflow-hidden border p-5 xl:p-6 ${
                    locked
                      ? 'border-[var(--inv-line-strong)] bg-[var(--inv-surface)] shadow-[0_18px_42px_var(--inv-shadow)] hover:-translate-y-1 hover:border-[var(--inv-accent)]'
                      : 'border-dashed border-[var(--inv-line-strong)] bg-[var(--inv-surface-dim)]'
                  }`}
                >
                  {/* Klein-Blue Slash Flash on Entrance */}
                  {locked && !calmFx && <span className="pillar-strike-flash" aria-hidden="true" />}

                  <div className="relative z-10">
                    <div className="mb-3 flex items-center justify-between border-b border-[var(--inv-line)] pb-2">
                      <span className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[var(--inv-accent)] uppercase">
                        {pillar.index}
                      </span>
                      <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--inv-ink-strong)] uppercase">
                        {locked ? 'ACTIVE' : 'NEXT'}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--inv-accent)] uppercase">
                          {pillar.roman}
                        </p>
                        <p className="font-mono-tech mt-1 text-[10px] tracking-[0.14em] text-[var(--inv-ink-muted)] uppercase">
                          CADENCE: {pillar.cadence}
                        </p>
                      </div>
                      <KleinSigilTile
                        variant={pillar.sigilVariant}
                        size={40}
                        className={locked ? 'rotate-0' : '-rotate-12 opacity-40'}
                      />
                    </div>

                    <h3 className="font-display mt-5 text-2xl font-bold tracking-[-0.025em] text-[var(--inv-ink-strong)] uppercase">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--inv-ink-body)]">{pillar.summary}</p>

                    <ul className="mt-5 space-y-2 border-t border-[var(--inv-line)] pt-4">
                      {pillar.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--inv-ink-strong)]">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--inv-accent)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[var(--inv-line)] pt-4">
                    <span className="font-mono-tech text-[10.5px] font-medium tracking-[0.16em] text-[var(--inv-ink-strong)] uppercase">
                      {pillar.engagement}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('signal')}
                      className="font-mono-tech btn-tactile-inv inline-flex min-h-[44px] cursor-pointer items-center px-2 py-1 text-[10.5px] font-medium tracking-[0.16em] text-[var(--inv-accent)] uppercase hover:underline"
                    >
                      INITIATE →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
