import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import type { ThemeVariant } from '../components/CinemaFrame';
import { CipherText } from '../components/CipherText';
import { TerminalTypewriter } from '../components/TerminalTypewriter';
import {
  FoundationCipherSVG,
  KleinSigilTile,
  TacticalBrackets,
  YReticles,
} from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';
import { SlidingIndicator } from '../components/SlidingIndicator';

interface ActWorkProps {
  calmFx: boolean;
  theme?: ThemeVariant;
  breachNonce?: number;
  onOpenProject: (project: ProjectItem) => void;
  onHoverQuote: (quote: string | null) => void;
  onFilterSwitch: () => void;
  onConstructStep: () => void;
}

const CATEGORIES: ProjectCategory[] = ['ALL', 'AI & AGENTS', 'WEB & PWA', 'LINUX & CLOUD'];

interface WorkFilterTabsProps {
  category: ProjectCategory;
  calmFx: boolean;
  showCounts?: boolean;
  onSelect: (cat: ProjectCategory) => void;
}

const WorkFilterTabs: React.FC<WorkFilterTabsProps> = ({
  category,
  calmFx,
  showCounts = false,
  onSelect,
}) => {
  const { containerRef, indicatorRef, setItemRef, rect } = useSlidingIndicator<HTMLButtonElement>(category);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % CATEGORIES.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = CATEGORIES.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const nextCat = CATEGORIES[nextIdx];
    onSelect(nextCat);
    btnRefs.current[nextCat]?.focus();
  };

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label="Filter projects by discipline"
      className="relative flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 md:flex-wrap md:overflow-visible"
    >
      <SlidingIndicator
        indicatorRef={indicatorRef}
        rect={rect}
        calmFx={calmFx}
      />

      {CATEGORIES.map((cat, idx) => {
        const count =
          cat === 'ALL'
            ? PROJECTS.length
            : PROJECTS.filter((p) => p.category === cat).length;
        const active = cat === category;
        return (
          <button
            key={cat}
            ref={(el) => {
              setItemRef(cat, el);
              btnRefs.current[cat] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls="work-stage-panel"
            onClick={() => onSelect(cat)}
            onKeyDown={(e) => handleTabKeyDown(e, idx)}
            onMouseEnter={() => foundationAudio.hoverTick()}
            className={`font-mono-tech hud-chamfer-sm relative z-10 inline-flex min-h-[44px] shrink-0 cursor-pointer items-center border px-3 py-2 text-[9.5px] tracking-[0.12em] uppercase transition-colors sm:text-[10px] ${
              active
                ? 'border-transparent bg-transparent font-semibold text-[var(--stark)]'
                : 'border-[var(--line-dark)] bg-[var(--abyss)] text-[var(--silver)] hover:border-[var(--stark)] hover:text-[var(--stark)]'
            }`}
          >
            {cat}
            {showCounts && (
              <>
                {' '}
                <span className={active ? 'ml-1 text-[var(--azure)]' : 'ml-1 text-[var(--ash)]'}>
                  [{count}]
                </span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
};

export const ActWork: React.FC<ActWorkProps> = ({
  calmFx,
  theme = 'foundation',
  breachNonce = 0,
  onOpenProject,
  onHoverQuote,
  onFilterSwitch,
  onConstructStep,
}) => {
  const isCyber = theme === 'cybernetic';
  const runwayRef = useRef<HTMLElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const railDotRef = useRef<HTMLSpanElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const [category, setCategory] = useState<ProjectCategory>('ALL');
  const [activeIdx, setActiveIdx] = useState(0);
  const [breaching, setBreaching] = useState(false);
  const lastIdxRef = useRef(0);
  const isPinnedActiveRef = useRef(false);
  const jumpLockRef = useRef<{ targetIdx: number; until: number } | null>(null);

  useEffect(() => {
    if (calmFx || breachNonce <= 0) {
      setBreaching(false);
      return;
    }
    setBreaching(true);
    const id = window.setTimeout(() => setBreaching(false), 340);
    return () => window.clearTimeout(id);
  }, [calmFx, breachNonce]);

  const visibleProjects = useMemo(
    () =>
      category === 'ALL'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === category),
    [category]
  );

  const safeIdx = Math.min(visibleProjects.length - 1, Math.max(0, activeIdx));
  const activeProject = visibleProjects[safeIdx] ?? visibleProjects[0];

  // Scroll-scrubbed pinned stage controller (ref-driven progress = zero React re-renders per scroll pixel)
  useEffect(() => {
    if (calmFx) return;

    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = runwayRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const totalRunway = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(totalRunway, Math.max(0, -rect.top));
      const p = scrolled / totalRunway;

      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleX(${Math.max(0.01, p)})`;
      }
      if (railDotRef.current) {
        railDotRef.current.style.left = `${p * 100}%`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${String(Math.round(p * 100)).padStart(3, '0')}%`;
      }

      const inPinnedZone = rect.top <= 48 && rect.bottom >= window.innerHeight - 48;
      const count = visibleProjects.length;
      const nextIdx =
        count <= 1
          ? 0
          : Math.min(count - 1, Math.max(0, Math.floor(p * count * 0.9999)));

      const lock = jumpLockRef.current;
      if (lock) {
        if (performance.now() < lock.until && nextIdx !== lock.targetIdx) {
          return;
        }
        jumpLockRef.current = null;
      }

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
  }, [calmFx, visibleProjects, onHoverQuote, onConstructStep]);

  const jumpToIndex = (idx: number) => {
    const clamped = Math.min(visibleProjects.length - 1, Math.max(0, idx));
    jumpLockRef.current = calmFx ? null : { targetIdx: clamped, until: performance.now() + 850 };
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
      const frac =
        visibleProjects.length <= 1
          ? 0.25
          : (clamped + 0.35) / visibleProjects.length;
      window.scrollTo({
        top: Math.round(topAbs + totalRunway * Math.min(0.96, frac)),
        behavior: 'smooth',
      });
    }
  };

  const handleCategory = (next: ProjectCategory) => {
    foundationAudio.clickLock();
    if (next === category) return;
    jumpLockRef.current = calmFx ? null : { targetIdx: 0, until: performance.now() + 700 };
    setCategory(next);
    setActiveIdx(0);
    lastIdxRef.current = 0;
    if (!calmFx) {
      foundationAudio.ditherScan();
      const el = runwayRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        // Reset runway scroll back to construct 01 when currently scrolled into the pinned runway
        if (rect.top < 0) {
          const topAbs = rect.top + window.scrollY;
          window.scrollTo({ top: Math.max(0, Math.round(topAbs)), behavior: 'smooth' });
        }
      }
    }
    onFilterSwitch();
  };

  const runwayHeightSvh = Math.max(165, visibleProjects.length * 36);

  // Calm / Reduced-Motion static layout
  if (calmFx) {
    return (
      <section
        id="work"
        aria-labelledby="work-heading"
        className="act-work-chamfer relative z-[16] bg-[var(--surf-void-92)] pb-[var(--sec-pad)]"
        style={{ paddingTop: 'calc(var(--sec-pad) + var(--chamfer))' }}
      >
        <div aria-hidden="true" className="act-work-seam-glow" />
        <div aria-hidden="true" className="act-work-seam-rail" />
        <div className="f-container">
          <header className="flex flex-col justify-between gap-6 border-b border-[var(--line-dark)] pb-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <FoundationCipherSVG
                  text="ARCHIVE"
                  height={15}
                  calmFx={calmFx}
                  className="text-[var(--stark)]"
                />
                <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--azure)] uppercase">
                  <TerminalTypewriter text="ACT II // CONSTRUCTS" calmFx={calmFx} />
                </span>
              </div>
              <h2
                id="work-heading"
                className="font-display text-[length:var(--text-h2)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--stark)] uppercase"
              >
                SELECTED CONSTRUCTS
              </h2>
            </div>
            <WorkFilterTabs
              category={category}
              calmFx={calmFx}
              onSelect={handleCategory}
            />
          </header>

          <div id="work-stage-panel" className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.length === 0 ? (
              <div className="col-span-full border border-[var(--line-dark)] bg-[var(--surf-abyss-90)] p-6 text-center">
                <p className="font-mono-tech text-xs tracking-[0.14em] text-[var(--silver)] uppercase">
                  No constructs found in {category}.
                </p>
                <button
                  type="button"
                  onClick={() => handleCategory('ALL')}
                  className="btn-foundation mt-4"
                >
                  Show All Constructs
                </button>
              </div>
            ) : (
              visibleProjects.map((project) => (
                <article
                  key={project.slug}
                  className="btn-tactile relative border border-[var(--line-dark)] bg-[var(--surf-abyss-90)] p-5 shadow-[inset_0_1px_0_var(--line-dark)] transition-colors hover:border-[var(--cobalt)]"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-[var(--line-dark)] pb-2">
                    <span className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--azure)] uppercase">
                      [{project.index}] {project.category}
                    </span>
                    <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--phosphor)] uppercase">
                      {project.year}
                    </span>
                  </div>
                  <img
                    src={project.previewPoster}
                    alt={project.title}
                    width={1280}
                    height={880}
                    className="mb-4 aspect-[16/11] w-full bg-[var(--slate)] object-contain"
                  />
                  <h3 className="font-display mt-1 text-xl font-bold text-[var(--stark)] uppercase">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="cursor-pointer text-left uppercase after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--azure)]"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="mt-2 text-xs text-[var(--silver)]">{project.summary}</p>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={runwayRef}
      id="work"
      aria-labelledby="work-heading"
      style={{ minHeight: `${runwayHeightSvh}svh` }}
      className="act-work-chamfer relative z-[16] scroll-mt-[var(--bar-top)] bg-[var(--surf-void-92)] pb-14"
    >
      {/* Architectural 45° Chamfer Signal Rail + Breach Glow */}
      <div aria-hidden="true" className="act-work-seam-glow" />
      <div
        aria-hidden="true"
        className={`act-work-seam-rail ${breaching ? 'seam-breach-pulse' : ''}`}
      />

      {/* STATICALLY PINNED FULL-WIDTH STAGE */}
      <div className="sticky top-[var(--bar-top)] flex min-h-[calc(100svh-var(--bar-top)-var(--bar-bot))] flex-col justify-center py-4 sm:py-5 xl:h-[calc(100svh-var(--bar-top)-var(--bar-bot))] xl:overflow-hidden xl:py-4">
        <div className="f-container flex h-full min-h-0 flex-col justify-center gap-3 sm:gap-4">
          {/* Header + Discipline Filter Bar */}
          <header
            className={`flex shrink-0 flex-col justify-between gap-3 border-b border-[var(--line-dark)] pb-3 md:flex-row md:items-end ${
              breaching ? 'work-breach-sync' : ''
            }`}
          >
            <div className="min-w-0">
              <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                <FoundationCipherSVG
                  text="ARCHIVE"
                  height={13}
                  calmFx={calmFx}
                  replayKey={breachNonce}
                  onStep={() => foundationAudio.cipherStep()}
                  className="text-[var(--stark)]"
                />
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--azure)] uppercase">
                  <TerminalTypewriter
                    text="ACT II // CONSTRUCTS"
                    calmFx={calmFx}
                    replayKey={breachNonce}
                    delayMs={160}
                    onStep={() => foundationAudio.cipherStep()}
                  />
                </span>
                <span className="font-mono-tech border border-[var(--cobalt)] bg-[var(--cobalt-soft)] px-2 py-0.5 text-[9px] tracking-[0.14em] text-[var(--stark)] uppercase">
                  {String(safeIdx + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')}
                </span>
              </div>
              <h2
                id="work-heading"
                className="font-display text-[clamp(1.5rem,3vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--stark)] uppercase"
              >
                <CipherText
                  text="SELECTED CONSTRUCTS"
                  calmFx={calmFx}
                  replayKey={breachNonce}
                  onStep={() => foundationAudio.cipherStep()}
                />
              </h2>
            </div>

            {/* Filter Tabs with synced gliding theme-aware indicator */}
            <WorkFilterTabs
              category={category}
              calmFx={calmFx}
              showCounts
              onSelect={handleCategory}
            />
          </header>

          {/* MINIMAL HAIRLINE CAD SCROLL-SYNC RAIL (Replaces bulky left totem) */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="relative flex-1 py-2">
              {/* Hairline base track */}
              <div className="relative h-[2px] w-full bg-[var(--line-dark)]">
                {/* Smooth Klein-Blue -> Azure energy fill */}
                <div
                  ref={railFillRef}
                  className="h-full origin-left bg-gradient-to-r from-[var(--cobalt)] to-[var(--azure)]"
                  style={{ transform: 'scaleX(0.01)' }}
                />
                {/* Crisp diamond telemetry head tracking exact scroll */}
                <span
                  ref={railDotRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[var(--stark)] bg-[var(--cobalt)]"
                  style={{ left: '0%' }}
                />
              </div>

              {/* Minimal clickable construct tick marks */}
              <div className="mt-1 flex items-center justify-between gap-1 overflow-x-auto">
                {visibleProjects.map((proj, idx) => {
                  const active = idx === safeIdx;
                  const passed = idx < safeIdx;
                  return (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => jumpToIndex(idx)}
                      onMouseEnter={() => foundationAudio.hoverTick()}
                      aria-label={`Jump to construct ${proj.index}: ${proj.title}`}
                      className={`font-mono-tech btn-tactile flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 text-[9.5px] tracking-[0.14em] uppercase transition-colors sm:flex-1 ${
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
                            ? 'bg-[var(--phosphor)]'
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

            <span
              ref={pctRef}
              className="font-mono-tech shrink-0 text-[10px] tracking-[0.16em] text-[var(--azure)]"
            >
              000%
            </span>
          </div>

          {/* MOBILE / TABLET (< xl): Full-width Pinned Active Construct Spotlight */}
          <div id="work-stage-panel" className="flex min-h-0 flex-col xl:hidden">
            {activeProject && (
              <article
                key={`mob-work-${activeProject.slug}`}
                className="relative overflow-hidden border border-[var(--line-dark-strong)] bg-[var(--surf-abyss-90)] shadow-[inset_0_1px_0_var(--line-dark)]"
              >
                <TacticalBrackets color="var(--azure)" size={9} />
                <div className="flex items-center justify-between border-b border-[var(--line-dark)] bg-[var(--surf-void-88)] px-4 py-1.5">
                  <span className="font-mono-tech text-[9.5px] tracking-[0.15em] text-[var(--azure)] uppercase">
                    [{activeProject.index}] {activeProject.category}
                  </span>
                  <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--phosphor)] uppercase">
                    ACTIVE
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject)}
                  aria-label={`Inspect ${activeProject.title} animated preview`}
                  className="relative block aspect-[16/11] max-h-[clamp(140px,25svh,235px)] w-full cursor-pointer overflow-hidden bg-[var(--slate)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--azure)] sm:max-h-[280px]"
                >
                  <video
                    key={activeProject.previewVideo}
                    src={activeProject.previewVideo}
                    poster={activeProject.previewPoster}
                    width={1280}
                    height={880}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={`${activeProject.title} animated showcase`}
                    className="h-full w-full bg-[var(--slate)] object-contain"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[var(--cobalt)] mix-blend-hard-light"
                    style={{ animation: 'klein-knockout-flash 280ms var(--ease-cut) forwards' }}
                  />
                  <YReticles color="#FFFFFF" />
                  <span
                    className={`font-mono-tech absolute bottom-2 left-2 z-20 bg-[rgba(4,6,12,0.86)] px-2 py-0.5 text-[9px] tracking-[0.14em] uppercase ${
                      isCyber ? 'text-[#A2BDFF]' : 'text-[#38B6FF]'
                    }`}
                  >
                    {activeProject.cipherCode} · {activeProject.year}
                  </span>
                </button>

                <div className="space-y-3 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <KleinSigilTile variant={activeProject.sigilVariant} size={32} />
                      <div className="min-w-0">
                        <h3 className="font-display truncate text-lg font-bold tracking-[-0.02em] text-[var(--stark)] uppercase sm:text-xl">
                          {activeProject.title}
                        </h3>
                        <p className="font-mono-tech truncate text-[9.5px] tracking-[0.12em] text-[var(--silver)] uppercase">
                          {activeProject.kind}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tech shrink-0 border border-[var(--line-dark)] px-2 py-0.5 text-[9px] text-[var(--azure)]">
                      {activeProject.category}
                    </span>
                  </div>

                  <p className="line-clamp-2 text-xs leading-relaxed text-[var(--silver)]">
                    {activeProject.summary}
                  </p>

                  <div className="grid grid-cols-3 gap-2 border-y border-[var(--line-dark)] py-2">
                    {activeProject.stats.map((st) => (
                      <div key={st.label}>
                        <p className="font-display text-sm font-bold text-[var(--stark)] tabular-nums sm:text-base">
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
                    onClick={() => onOpenProject(activeProject)}
                    className="btn-foundation w-full justify-between !py-2.5"
                  >
                    <span>Inspect Full Dossier</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            )}
          </div>

          {/* DESKTOP (xl+): Full-Width Split Construct Index + Active Spotlight */}
          <div className="hidden min-h-0 flex-1 grid-cols-[1.08fr_0.92fr] items-center gap-7 xl:grid xl:gap-8">
            <div className="relative flex max-h-full min-h-0 min-w-0 flex-col border border-[var(--line-dark)] bg-[var(--surf-abyss-90)] shadow-[inset_0_1px_0_var(--line-dark)]">
              <div className="flex shrink-0 items-center justify-between border-b border-[var(--line-dark)] bg-[var(--surf-void-92)] px-3.5 py-2">
                <span className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[var(--silver)] uppercase">
                  PROJECT INDEX [01–0{visibleProjects.length}]
                </span>
                <span className="font-mono-tech text-[9px] tracking-[0.16em] text-[var(--azure)] uppercase">
                  {visibleProjects.length} BUILDS
                </span>
              </div>
              <ul className="max-h-full divide-y divide-[var(--line-dark)] overflow-y-auto">
                {visibleProjects.map((project, idx) => {
                  const isActive = idx === safeIdx;
                  return (
                    <li key={project.slug} className="project-row relative">
                      <button
                        type="button"
                        onClick={() => {
                          if (isActive) {
                            onOpenProject(project);
                          } else {
                            jumpToIndex(idx);
                          }
                        }}
                        onMouseEnter={() => foundationAudio.hoverTick()}
                        className={`btn-tactile relative flex w-full cursor-pointer items-center justify-between gap-4 px-3.5 py-2 text-left transition-all duration-200 2xl:px-4 2xl:py-2.5 ${
                          isActive
                            ? 'border-l-2 border-[var(--cobalt)] bg-[var(--cobalt-soft)]'
                            : 'border-l-2 border-transparent hover:bg-[var(--surf-void-55)]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span
                            className={`font-mono-tech w-9 shrink-0 text-[11px] tracking-[0.14em] ${
                              isActive ? 'text-[var(--phosphor)]' : 'text-[var(--ash)]'
                            }`}
                          >
                            [{project.index}]
                          </span>
                          <KleinSigilTile
                            variant={project.sigilVariant}
                            size={26}
                            className={isActive ? 'rotate-0' : 'rotate-6 opacity-65'}
                          />
                          <div className="min-w-0">
                            <h3
                              className={`font-display rgb-hover truncate text-base font-bold tracking-[-0.02em] uppercase 2xl:text-lg ${
                                isActive ? 'text-[var(--stark)]' : 'text-[var(--silver)]'
                              }`}
                            >
                              {project.title}
                            </h3>
                            <p className="font-mono-tech truncate text-[10px] tracking-[0.12em] text-[var(--ash)] uppercase">
                              {project.kind}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="font-mono-tech hud-chamfer-sm border border-[var(--line-dark)] bg-[var(--surf-void-72)] px-2 py-0.5 text-[9.5px] tracking-[0.12em] text-[var(--silver)] uppercase">
                            {project.year}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`font-mono-tech text-sm transition-transform ${
                              isActive ? 'translate-x-1 text-[var(--phosphor)]' : 'text-[var(--ash)]'
                            }`}
                          >
                            →
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {activeProject && (
              <div
                key={`desk-work-${activeProject.slug}`}
                className="relative flex max-h-full min-w-0 flex-col overflow-hidden border border-[var(--line-dark-strong)] bg-[var(--surf-abyss-90)] shadow-[inset_0_1px_0_var(--line-dark)]"
              >
                <TacticalBrackets color="var(--azure)" size={10} />
                <div className="flex shrink-0 items-center justify-between border-b border-[var(--line-dark)] bg-[var(--surf-void-88)] px-4 py-2">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
                    [{activeProject.index}] {activeProject.category}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--phosphor)]">
                    PREVIEW
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject)}
                  aria-label={`Inspect ${activeProject.title} animated preview`}
                  className="relative block aspect-[16/10] max-h-[clamp(150px,28svh,272px)] w-full shrink-0 cursor-pointer overflow-hidden bg-[var(--slate)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--azure)]"
                >
                  <video
                    key={activeProject.previewVideo}
                    src={activeProject.previewVideo}
                    poster={activeProject.previewPoster}
                    width={1280}
                    height={800}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={`${activeProject.title} animated showcase`}
                    className="h-full w-full bg-[var(--slate)] object-contain"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[var(--cobalt)] mix-blend-hard-light"
                    style={{ animation: 'klein-knockout-flash 280ms var(--ease-cut) forwards' }}
                  />
                  <YReticles color="#FFFFFF" />
                </button>

                <div className="space-y-3 p-4 xl:p-5">
                  <div>
                    <h3 className="font-display truncate text-xl font-bold tracking-[-0.02em] text-[var(--stark)] uppercase xl:text-2xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--silver)] xl:text-sm">
                      {activeProject.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 border-y border-[var(--line-dark)] py-2.5">
                    {activeProject.stats.map((st) => (
                      <div key={st.label}>
                        <p className="font-display text-lg font-bold text-[var(--stark)] tabular-nums">
                          {st.value}
                        </p>
                        <p className="font-mono-tech text-[9px] tracking-[0.12em] text-[var(--ash)] uppercase">
                          {st.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProject(activeProject)}
                    onMouseEnter={() => foundationAudio.hoverTick()}
                    className="btn-foundation w-full justify-between"
                  >
                    <span>Inspect Full Dossier</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
