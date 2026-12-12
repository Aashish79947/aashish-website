import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioConfig';
import { soundEngine } from '../utils/soundEngine';

interface MatrixSectionProps {
  selectedCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const MatrixSection: React.FC<MatrixSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onSelectProject,
}) => {
  const { matrix } = PORTFOLIO_CONFIG;
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const filteredProjects =
    selectedCategory === 'All'
      ? matrix.projects
      : matrix.projects.filter((p) => p.category === selectedCategory);

  const countFor = (cat: ProjectCategory) =>
    cat === 'All'
      ? matrix.projects.length
      : matrix.projects.filter((p) => p.category === cat).length;

  return (
    <section id="matrix" className="pt-[clamp(56px,9vw,120px)]">
      {/* Chapter header rule */}
      <div
        data-agent-block="true"
        data-agent-label="SECTION"
        data-agent-mode="rv"
        className="mb-8 flex items-center justify-between gap-4 border-t border-[#23232b] pt-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]"
      >
        <span>03.00 — Matrix</span>
        <span className="tabular-nums">Index 03 / 04</span>
      </div>

      <span
        data-agent-block="true"
        data-agent-label="LABEL"
        data-agent-mode="rv"
        className="mb-2.5 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff4536]"
      >
        {matrix.eyebrow}
      </span>

      <h2
        data-agent-block="true"
        data-agent-label="TITLE"
        data-agent-mode="type"
        className="mb-4 font-[family-name:var(--font-body)] text-[clamp(34px,5.4vw,72px)] font-extrabold leading-none tracking-[-0.04em] text-[#efeeea] [text-wrap:balance]"
      >
        {matrix.heading}
      </h2>

      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <p
          data-agent-block="true"
          data-agent-label="TEXT"
          data-agent-mode="rv"
          className="max-w-[56ch] text-[15.5px] text-[#8d8c94] [text-wrap:pretty]"
        >
          {matrix.subtitle}
        </p>

        {/* Interactive Category Filter Controls */}
        <div
          data-agent-block="true"
          data-agent-label="FILTER"
          data-agent-mode="rv"
          role="group"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-2"
        >
          {matrix.categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  soundEngine.play('click');
                  onSelectCategory(category);
                }}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-[3px] border px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition-colors duration-150 ${
                  isActive
                    ? 'border-[#ff4536] bg-[#ff4536] text-white'
                    : 'border-[#23232b] bg-[#0d0d12] text-[#8d8c94] hover:border-[#3a3a45] hover:text-[#efeeea]'
                }`}
              >
                {category}{' '}
                <span
                  className={`ml-1 tabular-nums ${
                    isActive ? 'text-white/85' : 'text-[#8d8c94]/70'
                  }`}
                >
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hairline-joined 3-column architectural matrix with duotone-to-color visual previews */}
      <div
        id="project-grid"
        className="grid grid-cols-1 border-t border-l border-[#23232b] md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredProjects.map((project) => {
          const showThumb = Boolean(project.screenshotUrl) && !failedThumbs[project.id];
          return (
            <button
              key={project.id}
              type="button"
              data-agent-block="true"
              data-agent-label="CARD"
              data-agent-mode="rv"
              onClick={() => {
                soundEngine.play('shutter');
                onSelectProject(project);
              }}
              className="group relative flex min-w-0 cursor-pointer flex-col border-r border-b border-[#23232b] bg-[#07070a] text-left transition-colors duration-200 hover:bg-[#12121a] focus-visible:z-10"
            >
              {/* Cropped Duotone-to-Color Visual Preview Header */}
              <div className="matrix-thumb-wrap relative aspect-[16/9] w-full overflow-hidden border-b border-[#23232b]">
                {showThumb ? (
                  <>
                    <img
                      src={project.screenshotUrl}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedThumbs((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="matrix-thumb-img h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="portrait-scanlines pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-0"
                    />
                  </>
                ) : (
                  <div className="grid h-full w-full place-items-center bg-[#0d0d12] font-mono text-xs uppercase tracking-[0.16em] text-[#8d8c94]">
                    {project.id} · {project.title}
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col gap-3 px-6 pt-5 pb-5.5">
                {/* Top row: category & project index */}
                <div className="flex w-full items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
                  <span className="text-[#ff4536]">{project.category}</span>
                  <span className="text-[#8d8c94] tabular-nums">{project.id}</span>
                </div>

                {/* Project title & subtitle */}
                <div>
                  <h3 className="text-[19px] font-bold leading-[1.22] tracking-[-0.02em] text-[#efeeea] transition-colors duration-150 group-hover:text-[#ff4536]">
                    {project.title}
                  </h3>
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-[#8d8c94]">
                    {project.subtitle}
                  </span>
                </div>

                {/* Concise description */}
                <p className="flex-1 text-sm leading-[1.6] text-[#8d8c94]">
                  {project.shortSummary}
                </p>

                {/* Bottom row: unboxed tech stack + inspect affordance */}
                <div className="mt-2 flex w-full items-end justify-between gap-3 border-t border-[#23232b]/70 pt-3.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#c4c3be]">
                    {project.stack.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-[#8d8c94]/60">
                            /
                          </span>
                        )}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#8d8c94] transition-colors duration-150 group-hover:text-[#ff4536]">
                    Inspect
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
