import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { CipherText } from '../components/CipherText';
import {
  FoundationCipherSVG,
  KleinSigilTile,
  YReticles,
} from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

interface ActWorkProps {
  calmFx: boolean;
  onOpenProject: (project: ProjectItem) => void;
  onHoverQuote: (quote: string | null) => void;
  onFilterSwitch: () => void;
  onConstructStep: () => void;
}

const CATEGORIES: ProjectCategory[] = ['ALL', 'AI & AGENTS', 'WEB & PWA', 'LINUX & CLOUD'];

/**
 * ACT II // CONSTRUCTS — Pinned Horizontal Scroll Card Reel (Foundation Theme)
 * Vertical scroll smoothly translates a horizontal strip of architectural project cards
 * left-to-right (inspired by portfolio-v3's horizontal track), paired with:
 * - Exact ResizeObserver track width calculation (zero overshoot)
 * - Active-card Klein-Blue lock glow, Y-Reticles, knockout flash & CipherText decode
 * - Hairline CAD Progress Rail + Prev/Next tactical step buttons + Arrow key support
 * - D-Phrygian constructShift SFX + live Cinema Subtitle sync
 */
export const ActWork: React.FC<ActWorkProps> = ({
  calmFx,
  onOpenProject,
  onHoverQuote,
  onFilterSwitch,
  onConstructStep,
}) => {
  const runwayRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [category, setCategory] = useState<ProjectCategory>('ALL');
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [maxShift, setMaxShift] = useState(0);

  const lastIdxRef = useRef(0);
  const isPinnedActiveRef = useRef(false);

  const visibleProjects = useMemo(
    () =>
      category === 'ALL'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === category),
    [category]
  );

  const safeIdx = Math.min(visibleProjects.length - 1, Math.max(0, activeIdx));

  // Measure horizontal track overflow cleanly via ResizeObserver
  useEffect(() => {
    const vp = viewportRef.current;
    const tr = trackRef.current;
    if (!vp || !tr) return;

    const recalc = () => {
      const overflow = Math.max(0, tr.scrollWidth - vp.clientWidth);
      setMaxShift(overflow);
    };

    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(vp);
    ro.observe(tr);
    window.addEventListener('resize', recalc, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recalc);
    };
  }, [visibleProjects, calmFx]);

  // Vertical scroll -> horizontal card track translation + active card lock & SFX
  useEffect(() => {
    if (calmFx) {
      setProgress(0);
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
      setProgress(p);

      const inPinnedZone = rect.top <= 48 && rect.bottom >= window.innerHeight - 48;
      const count = visibleProjects.length;
      const nextIdx =
        count <= 1
          ? 0
          : Math.min(count - 1, Math.max(0, Math.round(p * (count - 1))));

      if (inPinnedZone) {
        if (!isPinnedActiveRef.current) {
          isPinnedActiveRef.current = true;
          const proj = visibleProjects[nextIdx];
          if (proj) onHoverQuote(proj.cinemaQuote);
        }
        if (nextIdx !== lastIdxRef.current) {
          lastIdxRef.current = nextIdx;
          setActiveIdx(nextIdx);
          foundationAudio.constructShift(nextIdx);
          onConstructStep();
          const proj = visibleProjects[nextIdx];
          if (proj) onHoverQuote(proj.cinemaQuote);
        }
      } else if (isPinnedActiveRef.current) {
        isPinnedActiveRef.current = false;
        onHoverQuote(null);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [calmFx, visibleProjects, onHoverQuote, onConstructStep]);

  const jumpToIndex = (idx: number) => {
    const count = visibleProjects.length;
    const clamped = Math.min(count - 1, Math.max(0, idx));
    setActiveIdx(clamped);
    lastIdxRef.current = clamped;
    foundationAudio.constructShift(clamped);
    onConstructStep();
    const proj = visibleProjects[clamped];
    if (proj) onHoverQuote(proj.cinemaQuote);

    if (!calmFx && runwayRef.current) {
      const el = runwayRef.current;
      const topAbs = el.getBoundingClientRect().top + window.scrollY;
      const totalRunway = Math.max(1, el.offsetHeight - window.innerHeight);
      const frac = count <= 1 ? 0 : clamped / (count - 1);
      window.scrollTo({
        top: Math.round(topAbs + totalRunway * frac),
        behavior: 'smooth',
      });
    } else if (calmFx && viewportRef.current) {
      const card = trackRef.current?.children[clamped] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  const handleCategory = (next: ProjectCategory) => {
    if (next === category) return;
    setCategory(next);
    setActiveIdx(0);
    lastIdxRef.current = 0;
    foundationAudio.ditherScan();
    onFilterSwitch();

    if (!calmFx && runwayRef.current) {
      const topAbs = runwayRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: Math.round(topAbs), behavior: 'smooth' });
    }
  };

  const runwayHeightSvh = Math.max(180, visibleProjects.length * 52);
  const pctStr = String(Math.round(progress * 100)).padStart(3, '0');
  const translateX = calmFx ? 0 : Math.round(progress * maxShift);

  return (
    <section
      ref={runwayRef}
      id="work"
      aria-labelledby="work-heading"
      style={calmFx ? undefined : { minHeight: `${runwayHeightSvh}svh` }}
      className={`relative z-10 overflow-x-clip border-t border-[var(--line-dark)] bg-[rgba(4,6,12,0.88)] backdrop-blur-sm ${
        calmFx ? 'py-[var(--sec-pad)]' : ''
      }`}
    >
      {/* STATICALLY PINNED HORIZONTAL CARD STAGE */}
      <div
        className={
          calmFx
            ? 'relative'
            : 'sticky top-[var(--bar-top)] flex h-[calc(100svh-var(--bar-top)-var(--bar-bot))] flex-col justify-center overflow-hidden py-4 sm:py-6'
        }
      >
        <div className="f-container flex min-h-0 flex-col gap-3.5 sm:gap-5">
          {/* Header + Filter Bar + Prev/Next Stepper */}
          <header className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div className="min-w-0">
              <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                <FoundationCipherSVG text="ARCHIVE" height={13} className="text-[var(--stark)]" />
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--azure)] uppercase">
                  ACT II // CONSTRUCTS
                </span>
                <span className="font-mono-tech border border-[var(--cobalt)] bg-[var(--cobalt-soft)] px-2 py-0.5 text-[9px] tracking-[0.14em] text-[var(--stark)] uppercase">
                  0{safeIdx + 1} / 0{visibleProjects.length}
                </span>
              </div>
              <h2
                id="work-heading"
                className="font-display text-[clamp(1.45rem,3vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--stark)] uppercase"
              >
                <span className="glitch-title" data-text="SELECTED CONSTRUCTS">
                  <CipherText
                    text="SELECTED CONSTRUCTS"
                    calmFx={calmFx}
                    onStep={() => foundationAudio.cipherStep()}
                  />
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 md:justify-end">
              {/* Filter Tabs — single-row horizontal scroll on compact phones */}
              <div
                role="tablist"
                aria-label="Filter projects by discipline"
                className="flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 md:flex-wrap md:overflow-visible"
              >
                {CATEGORIES.map((cat) => {
                  const count =
                    cat === 'ALL'
                      ? PROJECTS.length
                      : PROJECTS.filter((p) => p.category === cat).length;
                  const active = cat === category;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleCategory(cat)}
                      onMouseEnter={() => foundationAudio.hoverTick()}
                      className={`font-mono-tech shrink-0 cursor-pointer border px-2.5 py-1 text-[9.5px] tracking-[0.12em] uppercase transition-colors sm:text-[10px] ${
                        active
                          ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--stark)]'
                          : 'border-[var(--line-dark)] bg-[var(--abyss)] text-[var(--silver)] hover:border-[var(--stark)] hover:text-[var(--stark)]'
                      }`}
                    >
                      {cat} <span className="opacity-65">[{count}]</span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Horizontal Track Buttons */}
              <div className="hidden items-center gap-1 sm:flex">
                <button
                  type="button"
                  disabled={safeIdx <= 0}
                  onClick={() => jumpToIndex(safeIdx - 1)}
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  aria-label="Previous construct"
                  className="font-mono-tech cursor-pointer border border-[var(--line-dark-strong)] bg-[var(--abyss)] px-2.5 py-1 text-xs text-[var(--stark)] transition-colors hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ←
                </button>
                <button
                  type="button"
                  disabled={safeIdx >= visibleProjects.length - 1}
                  onClick={() => jumpToIndex(safeIdx + 1)}
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  aria-label="Next construct"
                  className="font-mono-tech cursor-pointer border border-[var(--line-dark-strong)] bg-[var(--abyss)] px-2.5 py-1 text-xs text-[var(--stark)] transition-colors hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  →
                </button>
              </div>
            </div>
          </header>

          {/* HORIZONTAL SCROLL CARD VIEWPORT */}
          <div
            ref={viewportRef}
            tabIndex={0}
            aria-label="Horizontal project constructs reel"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                jumpToIndex(safeIdx + 1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                jumpToIndex(safeIdx - 1);
              }
            }}
            className={`relative w-full focus:outline-none ${
              calmFx ? 'overflow-x-auto pb-2' : 'overflow-hidden'
            }`}
          >
            <div
              ref={trackRef}
              style={
                calmFx
                  ? undefined
                  : {
                      transform: `translate3d(${-translateX}px, 0, 0)`,
                      willChange: 'transform',
                    }
              }
              className="flex w-max items-stretch gap-4 sm:gap-6"
            >
              {visibleProjects.map((project, idx) => {
                const isActive = idx === safeIdx;
                return (
                  <article
                    key={project.slug}
                    onMouseEnter={() => {
                      foundationAudio.hoverTick();
                      onHoverQuote(project.cinemaQuote);
                    }}
                    className={`project-row group relative flex w-[min(84vw,356px)] shrink-0 flex-col justify-between overflow-hidden border transition-all duration-300 sm:w-[min(70vw,460px)] lg:w-[min(45vw,540px)] ${
                      isActive
                        ? 'border-[var(--cobalt)] bg-[var(--abyss)] shadow-[0_0_32px_rgba(27,66,255,0.22)]'
                        : 'border-[var(--line-dark)] bg-[rgba(8,12,23,0.72)] opacity-75 hover:opacity-100'
                    }`}
                  >
                    {/* Card Top Telemetry Strip */}
                    <div className="flex items-center justify-between border-b border-[var(--line-dark)] px-3.5 py-2 sm:px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono-tech text-[10px] tracking-[0.16em] ${
                            isActive ? 'text-[var(--phosphor)]' : 'text-[var(--ash)]'
                          }`}
                        >
                          {project.index} // {project.cipherCode}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--azure)] uppercase">
                        {project.category} · {project.year}
                      </span>
                    </div>

                    {/* Media Frame with Klein-Blue Knockout Burst & Y-Reticles */}
                    <div
                      onClick={() => onOpenProject(project)}
                      className="relative aspect-[16/9] max-h-[clamp(140px,24svh,220px)] w-full cursor-pointer overflow-hidden bg-[var(--void)] sm:max-h-[245px]"
                    >
                      <img
                        src={project.frames[0].src}
                        alt={project.frames[0].caption}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      {/* Klein-Blue flash on active card lock */}
                      {isActive && !calmFx && (
                        <span
                          key={`flash-${project.slug}-${safeIdx}`}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[var(--cobalt)] mix-blend-hard-light"
                          style={{ animation: 'klein-knockout-flash 280ms var(--ease-cut) forwards' }}
                        />
                      )}
                      <YReticles color={isActive ? '#FFFFFF' : 'rgba(255,255,255,0.45)'} />
                    </div>

                    {/* Card Editorial Body */}
                    <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
                      <div>
                        <div className="flex items-center gap-3">
                          <KleinSigilTile
                            variant={project.sigilVariant}
                            size={32}
                            className={isActive ? 'rotate-0' : '-rotate-6 opacity-75'}
                          />
                          <div className="min-w-0">
                            <h3 className="font-display rgb-hover truncate text-lg font-bold tracking-[-0.02em] text-[var(--stark)] uppercase sm:text-2xl">
                              {isActive ? (
                                <CipherText text={project.title} calmFx={calmFx} />
                              ) : (
                                project.title
                              )}
                            </h3>
                            <p className="font-mono-tech truncate text-[9.5px] tracking-[0.13em] text-[var(--silver)] uppercase">
                              {project.kind}
                            </p>
                          </div>
                        </div>

                        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[var(--silver)] sm:text-sm">
                          {project.summary}
                        </p>
                      </div>

                      <div>
                        <div className="mb-3 grid grid-cols-3 gap-2 border-y border-[var(--line-dark)] py-2">
                          {project.stats.map((st) => (
                            <div key={st.label}>
                              <p className="font-display text-sm font-bold text-[var(--stark)] sm:text-base">
                                {st.value}
                              </p>
                              <p className="font-mono-tech truncate text-[8.5px] tracking-[0.1em] text-[var(--ash)] uppercase">
                                {st.label}
                              </p>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          onMouseEnter={() => foundationAudio.hoverTick()}
                          className="btn-foundation w-full justify-between !py-2.5"
                        >
                          <span>Inspect Full Dossier</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* BOTTOM HAIRLINE CAD HORIZONTAL PROGRESS RAIL */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 pt-1">
              <div className="relative h-[2px] w-full bg-[var(--line-dark)]">
                <div
                  className="h-full origin-left bg-gradient-to-r from-[var(--cobalt)] to-[var(--azure)] transition-transform duration-100"
                  style={{ transform: `scaleX(${Math.max(0.02, progress)})` }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[var(--stark)] bg-[var(--cobalt)] shadow-[0_0_8px_var(--azure)] transition-[left] duration-100"
                  style={{ left: `${progress * 100}%` }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between gap-1">
                {visibleProjects.map((proj, idx) => {
                  const active = idx === safeIdx;
                  const passed = idx < safeIdx;
                  return (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => jumpToIndex(idx)}
                      onMouseEnter={() => foundationAudio.hoverTick()}
                      className={`font-mono-tech flex cursor-pointer items-center gap-1.5 text-[9.5px] tracking-[0.14em] uppercase transition-colors ${
                        active
                          ? 'text-[var(--stark)]'
                          : passed
                            ? 'text-[var(--azure)]'
                            : 'text-[var(--ash)] hover:text-[var(--silver)]'
                      }`}
                    >
                      <span
                        className={`inline-block h-1.5 w-1.5 rotate-45 transition-colors ${
                          active
                            ? 'bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]'
                            : passed
                              ? 'bg-[var(--cobalt)]'
                              : 'bg-[var(--line-dark-strong)]'
                        }`}
                      />
                      <span>{proj.index}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <span className="font-mono-tech shrink-0 text-[10px] tracking-[0.16em] text-[var(--azure)]">
              {pctStr}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
