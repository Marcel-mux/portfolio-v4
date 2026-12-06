import React, { useState } from 'react';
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
}

const CATEGORIES: ProjectCategory[] = ['ALL', 'AI & AGENTS', 'WEB & PWA', 'LINUX & CLOUD'];

export const ActWork: React.FC<ActWorkProps> = ({
  calmFx,
  onOpenProject,
  onHoverQuote,
  onFilterSwitch,
}) => {
  const [category, setCategory] = useState<ProjectCategory>('ALL');
  const [hoveredSlug, setHoveredSlug] = useState<string>(PROJECTS[0].slug);

  const visibleProjects =
    category === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category);

  const previewProject =
    visibleProjects.find((p) => p.slug === hoveredSlug) ?? visibleProjects[0];

  const handleCategory = (next: ProjectCategory) => {
    if (next === category) return;
    setCategory(next);
    foundationAudio.ditherScan();
    onFilterSwitch();
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 border-t border-[var(--line-dark)] bg-[rgba(4,6,12,0.88)] py-[var(--sec-pad)] backdrop-blur-sm"
    >
      <div className="f-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[78px_1fr]">
          {/* Left Sticky Distressed White Vesica Monolith Spine (Frames 08 & 09) */}
          <div className="hidden lg:block">
            <div className="sticky top-[calc(var(--bar-top)+24px)]">
              <VesicaTotemSpine />
            </div>
          </div>

          <div>
            {/* Section Header */}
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
                  <span className="glitch-title" data-text="SELECTED CONSTRUCTS">
                    <CipherText
                      text="SELECTED CONSTRUCTS"
                      calmFx={calmFx}
                      onStep={() => foundationAudio.cipherStep()}
                    />
                  </span>
                </h2>
                <p className="mt-3 max-w-xl text-[var(--text-body)] text-[var(--silver)]">
                  Six live production systems spanning autonomous AI agents, Web/PWA interfaces,
                  and hardened Linux fleets. Hover to inspect telemetry; click to open full dossier.
                </p>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter projects by discipline"
                className="flex flex-wrap gap-1.5"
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
                      className={`font-mono-tech cursor-pointer border px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                        active
                          ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--stark)]'
                          : 'border-[var(--line-dark)] bg-[var(--abyss)] text-[var(--silver)] hover:border-[var(--stark)] hover:text-[var(--stark)]'
                      }`}
                    >
                      {cat} <span className="opacity-65">[0{count}]</span>
                    </button>
                  );
                })}
              </div>
            </header>

            {/* Split Index + Live Desktop Preview Frame */}
            <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-[1.25fr_0.75fr]">
              {/* Construct Index Rows */}
              <ul className="divide-y divide-[var(--line-dark)] border-b border-[var(--line-dark)]">
                {visibleProjects.map((project) => {
                  const isActive = previewProject?.slug === project.slug;
                  return (
                    <li
                      key={project.slug}
                      className="project-row group relative"
                      onMouseEnter={() => {
                        setHoveredSlug(project.slug);
                        onHoverQuote(project.cinemaQuote);
                        foundationAudio.hoverTick();
                      }}
                      onMouseLeave={() => onHoverQuote(null)}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className={`relative flex w-full cursor-pointer flex-col gap-4 py-6 text-left transition-colors sm:flex-row sm:items-center sm:justify-between ${
                          isActive ? 'bg-[rgba(27,66,255,0.06)]' : 'hover:bg-[rgba(255,255,255,0.025)]'
                        } px-3 sm:px-4`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-mono-tech w-7 shrink-0 text-xs tracking-[0.15em] text-[var(--ash)] group-hover:text-[var(--azure)]">
                            {project.index}
                          </span>
                          <KleinSigilTile
                            variant={project.sigilVariant}
                            size={36}
                            className="rotate-6 group-hover:rotate-0"
                          />
                          <div>
                            <h3 className="font-display rgb-hover text-xl font-bold tracking-[-0.02em] text-[var(--stark)] uppercase sm:text-2xl">
                              <CipherText
                                text={project.title}
                                calmFx={calmFx}
                                triggerOnHover
                              />
                            </h3>
                            <p className="font-mono-tech mt-1 text-[10.5px] tracking-[0.14em] text-[var(--silver)] uppercase">
                              {project.kind}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-5 pl-11 sm:justify-end sm:pl-0">
                          <span className="font-mono-tech border border-[var(--line-dark)] px-2 py-0.5 text-[10px] tracking-[0.14em] text-[var(--silver)] uppercase">
                            {project.category}
                          </span>
                          <span className="font-mono-tech text-xs text-[var(--ash)]">
                            {project.year}
                          </span>
                          <span
                            aria-hidden="true"
                            className="font-mono-tech text-base text-[var(--stark)] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[var(--azure)]"
                          >
                            →
                          </span>
                        </div>
                      </button>

                      {/* Mobile inline capture thumbnail */}
                      <div className="mb-5 px-3 xl:hidden">
                        <div
                          onClick={() => onOpenProject(project)}
                          className="relative aspect-[16/9] cursor-pointer overflow-hidden border border-[var(--line-dark)] bg-[var(--abyss)]"
                        >
                          <img
                            src={project.frames[0].src}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                          <span className="klein-flash-layer" />
                          <YReticles color="rgba(255,255,255,0.75)" />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Sticky Desktop Preview Viewport with Klein-Blue Knockout Flash (Frames 03 & 07) */}
              {previewProject && (
                <div className="hidden xl:block">
                  <div className="sticky top-[calc(var(--bar-top)+28px)] border border-[var(--line-dark-strong)] bg-[var(--abyss)]">
                    <div className="flex items-center justify-between border-b border-[var(--line-dark)] px-4 py-2.5">
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
                        PREVIEW // {previewProject.cipherCode}
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ash)]">
                        {previewProject.year}
                      </span>
                    </div>

                    <div
                      key={previewProject.slug}
                      onClick={() => onOpenProject(previewProject)}
                      className="project-row relative aspect-[16/11] cursor-pointer overflow-hidden bg-[var(--void)]"
                    >
                      <img
                        src={previewProject.frames[0].src}
                        alt={previewProject.frames[0].caption}
                        className="h-full w-full object-cover"
                      />
                      {/* Triggered Klein-Blue knockout burst on project change */}
                      {!calmFx && (
                        <span
                          className="pointer-events-none absolute inset-0 bg-[var(--cobalt)] mix-blend-hard-light"
                          style={{ animation: 'klein-knockout-flash 260ms var(--ease-cut) forwards' }}
                        />
                      )}
                      <YReticles color="#FFFFFF" />
                    </div>

                    <div className="space-y-4 p-5">
                      <p className="text-sm leading-relaxed text-[var(--silver)]">
                        {previewProject.summary}
                      </p>

                      <div className="grid grid-cols-3 gap-2 border-y border-[var(--line-dark)] py-3">
                        {previewProject.stats.map((st) => (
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
                        onClick={() => onOpenProject(previewProject)}
                        onMouseEnter={() => foundationAudio.hoverTick()}
                        className="btn-foundation w-full justify-between"
                      >
                        <span>Inspect Full Dossier</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
