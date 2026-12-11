import React, { useEffect, useRef } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { CipherText } from './CipherText';
import { FoundationCipherSVG, KleinSigilTile, YReticles } from './SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  calmFx?: boolean;
  onClose: () => void;
  onSelectProject: (p: ProjectItem) => void;
  allProjects: ProjectItem[];
}

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({
  project,
  calmFx = false,
  onClose,
  onSelectProject,
  allProjects,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(scrollContainerRef, Boolean(project));

  useEffect(() => {
    if (!project) return;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-[var(--surf-backdrop)] p-0 backdrop-blur-md sm:p-6 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={scrollContainerRef}
        tabIndex={-1}
        className="relative h-full w-full max-w-4xl overflow-y-auto border border-[var(--line-dark-strong)] bg-[var(--void)] text-[var(--alabaster)] shadow-[0_24px_96px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-[var(--azure)] sm:h-auto sm:max-h-[90vh]"
      >
        {/* Sticky Top Case Study Bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--line-dark)] bg-[var(--void)] px-6 py-3 sm:px-10">
          <div className="flex items-center gap-3">
            <KleinSigilTile variant={project.sigilVariant} size={28} />
            <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--silver)] uppercase">
              CASE STUDY [{project.index}]
            </span>
            <span className="font-mono-tech hidden border border-[var(--line-dark)] bg-[var(--surf-abyss-86)] px-2 py-0.5 text-[9px] tracking-[0.14em] text-[var(--phosphor)] uppercase sm:inline-block">
              {project.year}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              foundationAudio.clickLock();
              onClose();
            }}
            className="font-mono-tech btn-tactile hud-chamfer-sm inline-flex min-h-[44px] cursor-pointer items-center border border-[var(--line-dark-strong)] px-3.5 py-2 text-[10.5px] tracking-[0.16em] text-[var(--stark)] uppercase hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)] hover:text-[var(--on-accent)]"
          >
            CLOSE [ESC]
          </button>
        </div>

        {/* Diagonal Split Editorial Header (Frame 16) */}
        <div className="relative overflow-hidden border-b border-[var(--line-dark)] bg-[var(--abyss)] px-6 py-10 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="stipple-dark pointer-events-none absolute top-0 right-0 h-full w-2/5 opacity-60"
            style={{ clipPath: 'polygon(28% 0, 100% 0, 100% 100%, 0 100%)' }}
          />
          <div className="relative z-10">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <FoundationCipherSVG
                key={`stamp-${project.slug}`}
                text={project.cipherCode}
                height={15}
                calmFx={calmFx}
                onStep={() => foundationAudio.cipherStep()}
                className="text-[var(--azure)]"
              />
              <span className="font-mono-tech border border-[var(--cobalt)] bg-[var(--cobalt-soft)] px-2 py-0.5 text-[10px] tracking-[0.14em] text-[var(--stark)] uppercase">
                {project.category}
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--ash)]">
                {project.year} · {project.client}
              </span>
            </div>

            <h2
              id="case-study-title"
              className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--stark)] uppercase sm:text-5xl"
            >
              <CipherText key={`title-${project.slug}`} text={project.title} calmFx={calmFx} />
            </h2>
            <p className="font-serif-cinema mt-3 text-xl italic text-[var(--silver)] sm:text-2xl">
              “{project.cinemaQuote}”
            </p>

            {/* Real Metrics Strip */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[var(--line-dark)] pt-6">
              {project.stats.map((st) => (
                <div key={st.label}>
                  <p className="font-display text-2xl font-bold text-[var(--stark)] tabular-nums sm:text-3xl">
                    <CipherText key={`stat-${project.slug}-${st.label}`} text={st.value} calmFx={calmFx} />
                  </p>
                  <p className="font-mono-tech mt-1 text-[10px] tracking-[0.14em] text-[var(--ash)] uppercase">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="space-y-10 px-6 py-10 sm:px-10">
          {/* Brief & Metadata */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="space-y-4 md:col-span-2">
              <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--azure)] uppercase">
                01 // OVERVIEW
              </h3>
              {project.brief.map((para, i) => (
                <p key={i} className="text-[length:var(--text-body)] leading-[1.7] text-[var(--silver)]">
                  {para}
                </p>
              ))}
            </div>

            <div className="space-y-4 border-t border-[var(--line-dark)] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ash)] uppercase">
                  ROLE
                </p>
                <p className="mt-1 text-sm text-[var(--alabaster)]">{project.role}</p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ash)] uppercase">
                  STACK
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech border border-[var(--line-dark)] bg-[var(--slate)] px-2 py-0.5 text-[10px] text-[var(--silver)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  className="btn-foundation !px-4 !py-2.5"
                >
                  <span>GitHub Repo</span>
                  <span aria-hidden="true">↗</span>
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => foundationAudio.hoverTick()}
                    className="btn-foundation btn-foundation-ghost !px-4 !py-2.5"
                  >
                    <span>Live Deploy</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Real Build Screenshots framed in Y-Reticles */}
          <div>
            <h3 className="font-mono-tech mb-4 text-[11px] tracking-[0.16em] text-[var(--azure)] uppercase">
              02 // SCREENSHOTS
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {project.frames.map((frame) => (
                <figure
                  key={frame.src}
                  className="group relative overflow-hidden border border-[var(--line-dark)] bg-[var(--abyss)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[var(--slate)]">
                    <img
                      src={frame.src}
                      alt={frame.caption}
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <YReticles color="rgba(255,255,255,0.8)" />
                  </div>
                  <figcaption className="font-mono-tech border-t border-[var(--line-dark)] px-3 py-2 text-[10px] tracking-[0.14em] text-[var(--silver)] uppercase">
                    {frame.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Engineering Execution Steps */}
          <div>
            <h3 className="font-mono-tech mb-4 text-[11px] tracking-[0.16em] text-[var(--azure)] uppercase">
              03 // ARCHITECTURE &amp; EXECUTION
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.steps.map((s, idx) => (
                <div
                  key={s.title}
                  className="relative border border-[var(--line-dark)] bg-[var(--abyss)] p-4"
                >
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--cobalt-ink)]">
                    0{idx + 1}
                  </p>
                  <h4 className="font-display mt-1.5 text-base font-semibold text-[var(--stark)]">
                    {s.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--silver)]">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Production Status Callout + Next Construct */}
          <div className="flex flex-col justify-between gap-5 border-t border-[var(--line-dark)] pt-6 sm:flex-row sm:items-center">
            <div className="max-w-lg">
              <p className="font-mono-tech text-[10px] tracking-[0.15em] text-[var(--phosphor)] uppercase">
                ● {project.statusBy}
              </p>
              <p className="mt-1 text-sm text-[var(--silver)]">{project.statusNote}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="btn-foundation shrink-0"
            >
              <span>Next: {nextProject.title}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
