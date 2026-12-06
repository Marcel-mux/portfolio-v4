import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { CipherText } from '../components/CipherText';
import {
  FoundationCipherSVG,
  KleinSigilTile,
  VesicaTotemSpine,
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

export const ActWork: React.FC<ActWorkProps> = ({
  calmFx,
  onOpenProject,
  onHoverQuote,
  onFilterSwitch,
  onConstructStep,
}) => {
  const runwayRef = useRef<HTMLElement | null>(null);
  const [category, setCategory] = useState<ProjectCategory>('ALL');
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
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
  const activeProject = visibleProjects[safeIdx] ?? visibleProjects[0];

  // Scroll-scrubbed pinned stage controller
  useEffect(() => {
    if (calmFx) {
      setProgress(1);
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
          : Math.min(count - 1, Math.max(0, Math.floor(p * count * 0.9999)));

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

  // Smoothly scroll runway to a chosen construct index so scroll position stays synced
  const jumpToIndex = (idx: number) => {
    const clamped = Math.min(visibleProjects.length - 1, Math.max(0, idx));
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
    if (next === category) return;
    setCategory(next);
    setActiveIdx(0);
    lastIdxRef.current = 0;
    foundationAudio.ditherScan();
    onFilterSwitch();
  };

  const runwayHeightSvh = Math.max(195, visibleProjects.length * 56);

  // Calm / Reduced-Motion static layout
  if (calmFx) {
    return (
      <section
        id="work"
        aria-labelledby="work-heading"
        className="relative z-10 border-t border-[var(--line-dark)] bg-[rgba(4,6,12,0.9)] py-[var(--sec-pad)]"
      >
        <div className="f-container">
          <header className="flex flex-col justify-between gap-6 border-b border-[var(--line-dark)] pb-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <FoundationCipherSVG text="ARCHIVE" height={15} className="text-[var(--stark)]" />
                <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--azure)] uppercase">
                  ACT II // CONSTRUCTS
                </span>
              </div>
              <h2
                id="work-heading"
                className="font-display text-[var(--text-h2)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--stark)] uppercase"
              >
                SELECTED CONSTRUCTS
              </h2>
            </div>
            <div role="tablist" aria-label="Filter projects by discipline" className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={cat === category}
                  onClick={() => handleCategory(cat)}
                  className={`font-mono-tech cursor-pointer border px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase ${
                    cat === category
                      ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--stark)]'
                      : 'border-[var(--line-dark)] bg-[var(--abyss)] text-[var(--silver)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </header>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.slug}
                onClick={() => onOpenProject(project)}
                className="cursor-pointer border border-[var(--line-dark)] bg-[var(--abyss)] p-5"
              >
                <img
                  src={project.frames[0].src}
                  alt={project.title}
                  className="mb-4 aspect-[16/10] w-full object-cover"
                />
                <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--azure)] uppercase">
                  {project.index} // {project.category}
                </p>
                <h3 className="font-display mt-1 text-xl font-bold text-[var(--stark)] uppercase">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs text-[var(--silver)]">{project.summary}</p>
              </article>
            ))}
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
      className="relative z-10 overflow-x-clip border-t border-[var(--line-dark)] bg-[rgba(4,6,12,0.88)] backdrop-blur-sm"
    >
      {/* STATICALLY PINNED VIEWPORT STAGE */}
      <div className="sticky top-[var(--bar-top)] flex h-[calc(100svh-var(--bar-top)-var(--bar-bot))] flex-col justify-center overflow-hidden py-4 sm:py-6">
        <div className="f-container h-full">
          <div className="grid h-full grid-cols-[34px_1fr] items-center gap-3 sm:gap-5 lg:grid-cols-[80px_1fr] lg:gap-8">
            {/* LEFT ANIMATED SACRED VESICA TOTEM SCROLL-LOADER (Mobile Compact + Desktop Full) */}
            <div className="flex h-full items-center justify-center">
              <VesicaTotemSpine
                compact
                progress={progress}
                activeIndex={safeIdx}
                totalItems={visibleProjects.length}
                className="lg:hidden"
              />
              <VesicaTotemSpine
                progress={progress}
                activeIndex={safeIdx}
                totalItems={visibleProjects.length}
                className="hidden lg:flex"
              />
            </div>

            {/* RIGHT MAIN PINNED ARCHIVE STAGE */}
            <div className="flex h-full min-w-0 flex-col justify-center gap-4 sm:gap-5">
              {/* Compact Pinned Header + Discipline Filter Bar */}
              <header className="flex flex-col justify-between gap-3 border-b border-[var(--line-dark)] pb-3.5 md:flex-row md:items-end">
                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                    <FoundationCipherSVG text="ARCHIVE" height={13} className="text-[var(--stark)]" />
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--azure)] uppercase">
                      ACT II // CONSTRUCTS
                    </span>
                    <span className="font-mono-tech border border-[var(--cobalt)] bg-[var(--cobalt-soft)] px-2 py-0.5 text-[9px] tracking-[0.14em] text-[var(--stark)] uppercase">
                      PINNED 0{safeIdx + 1}/0{visibleProjects.length}
                    </span>
                  </div>
                  <h2
                    id="work-heading"
                    className="font-display text-[clamp(1.45rem,2.9vw,3rem)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--stark)] uppercase"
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

                {/* Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter projects by discipline"
                  className="flex flex-wrap gap-1"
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
                        className={`font-mono-tech cursor-pointer border px-2 py-1 text-[9px] tracking-[0.12em] uppercase transition-colors sm:px-2.5 sm:text-[10px] ${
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
              </header>

              {/* MOBILE / TABLET (< xl): Compact Jump Strip + Pinned Active Construct Card */}
              <div className="flex min-h-0 flex-col gap-3 xl:hidden">
                {/* Numbered Construct Selector Strip */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  {visibleProjects.map((proj, idx) => {
                    const active = idx === safeIdx;
                    return (
                      <button
                        key={proj.slug}
                        type="button"
                        onClick={() => jumpToIndex(idx)}
                        className={`font-mono-tech shrink-0 border px-2.5 py-1 text-[9.5px] tracking-[0.14em] uppercase transition-colors ${
                          active
                            ? 'border-[var(--azure)] bg-[var(--cobalt)] text-[var(--stark)]'
                            : idx < safeIdx
                              ? 'border-[var(--line-dark-strong)] bg-[rgba(27,66,255,0.14)] text-[var(--alabaster)]'
                              : 'border-[var(--line-dark)] bg-[var(--abyss)] text-[var(--ash)]'
                        }`}
                      >
                        {proj.index}
                      </button>
                    );
                  })}
                </div>

                {/* Active Construct Card */}
                {activeProject && (
                  <article
                    key={`mob-work-${activeProject.slug}`}
                    className="relative overflow-hidden border border-[var(--line-dark-strong)] bg-[var(--abyss)]"
                  >
                    <div
                      onClick={() => onOpenProject(activeProject)}
                      className="relative aspect-[16/9] max-h-[210px] w-full cursor-pointer overflow-hidden bg-[var(--void)] sm:max-h-[260px]"
                    >
                      <img
                        src={activeProject.frames[0].src}
                        alt={activeProject.frames[0].caption}
                        className="h-full w-full object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[var(--cobalt)] mix-blend-hard-light"
                        style={{ animation: 'klein-knockout-flash 280ms var(--ease-cut) forwards' }}
                      />
                      <YReticles color="#FFFFFF" />
                      <span className="font-mono-tech absolute bottom-2 left-2 z-20 bg-[rgba(4,6,12,0.85)] px-2 py-0.5 text-[9px] tracking-[0.14em] text-[var(--azure)] uppercase">
                        {activeProject.cipherCode} · {activeProject.year}
                      </span>
                    </div>

                    <div className="space-y-3 p-3.5 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <KleinSigilTile variant={activeProject.sigilVariant} size={30} />
                          <div className="min-w-0">
                            <h3 className="font-display truncate text-lg font-bold tracking-[-0.02em] text-[var(--stark)] uppercase sm:text-xl">
                              <CipherText text={activeProject.title} calmFx={calmFx} />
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

              {/* DESKTOP (xl+): Split Index Rail + Active Construct Spotlight */}
              <div className="hidden min-h-0 grid-cols-[1.08fr_0.92fr] items-center gap-7 xl:grid">
                {/* Compact Construct Index List */}
                <ul className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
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
                          className={`relative flex w-full cursor-pointer items-center justify-between gap-4 px-3.5 py-3.5 text-left transition-all duration-200 ${
                            isActive
                              ? 'border-l-2 border-[var(--cobalt)] bg-[rgba(27,66,255,0.14)]'
                              : 'border-l-2 border-transparent hover:bg-[rgba(255,255,255,0.03)]'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3.5">
                            <span
                              className={`font-mono-tech w-6 shrink-0 text-xs tracking-[0.14em] ${
                                isActive ? 'text-[var(--phosphor)]' : 'text-[var(--ash)]'
                              }`}
                            >
                              {project.index}
                            </span>
                            <KleinSigilTile
                              variant={project.sigilVariant}
                              size={30}
                              className={isActive ? 'rotate-0 shadow-[0_0_16px_var(--cobalt-glow)]' : 'rotate-6 opacity-65'}
                            />
                            <div className="min-w-0">
                              <h3
                                className={`font-display rgb-hover truncate text-lg font-bold tracking-[-0.02em] uppercase ${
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
                            <span className="font-mono-tech border border-[var(--line-dark)] px-2 py-0.5 text-[9.5px] tracking-[0.12em] text-[var(--silver)] uppercase">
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

                {/* Active Construct Spotlight Viewport */}
                {activeProject && (
                  <div
                    key={`desk-work-${activeProject.slug}`}
                    className="relative overflow-hidden border border-[var(--line-dark-strong)] bg-[var(--abyss)]"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--line-dark)] px-4 py-2.5">
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
                        LOCKED // {activeProject.cipherCode} · {activeProject.category}
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--phosphor)]">
                        ● ACTIVE
                      </span>
                    </div>

                    <div
                      onClick={() => onOpenProject(activeProject)}
                      className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[var(--void)]"
                    >
                      <img
                        src={activeProject.frames[0].src}
                        alt={activeProject.frames[0].caption}
                        className="h-full w-full object-cover"
                      />
                      {/* Triggered Klein-Blue knockout burst on every construct scroll lock */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[var(--cobalt)] mix-blend-hard-light"
                        style={{ animation: 'klein-knockout-flash 280ms var(--ease-cut) forwards' }}
                      />
                      <YReticles color="#FFFFFF" />
                    </div>

                    <div className="space-y-3.5 p-5">
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--stark)] uppercase">
                          <CipherText text={activeProject.title} calmFx={calmFx} />
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--silver)]">
                          {activeProject.summary}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2 border-y border-[var(--line-dark)] py-3">
                        {activeProject.stats.map((st) => (
                          <div key={st.label}>
                            <p className="font-display text-lg font-bold text-[var(--stark)]">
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
        </div>
      </div>
    </section>
  );
};
