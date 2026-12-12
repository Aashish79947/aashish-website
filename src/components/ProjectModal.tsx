import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioConfig';
import { soundEngine } from '../utils/soundEngine';

interface ProjectModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  projects,
  onSelectProject,
  onClose,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const currentIdx = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const hasMultiple = projects.length > 1 && currentIdx !== -1;

  const goPrev = () => {
    if (!hasMultiple) return;
    soundEngine.play('shutter');
    const prevIdx = (currentIdx - 1 + projects.length) % projects.length;
    onSelectProject(projects[prevIdx]);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    soundEngine.play('shutter');
    const nextIdx = (currentIdx + 1) % projects.length;
    onSelectProject(projects[nextIdx]);
  };

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        e.preventDefault();
        soundEngine.play('shutter');
        const prevIdx = (currentIdx - 1 + projects.length) % projects.length;
        onSelectProject(projects[prevIdx]);
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        e.preventDefault();
        soundEngine.play('shutter');
        const nextIdx = (currentIdx + 1) % projects.length;
        onSelectProject(projects[nextIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, currentIdx, hasMultiple, projects, onSelectProject, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#07070a]/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flagship-frame animate-modal-enter relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#23232b] bg-[#0d0d12] p-6 shadow-2xl sm:p-8">
        {/* Top Metadata & Paging/Close Controls */}
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]">
            <span className="text-[#ff4536]">{project.category}</span>
            <span aria-hidden="true">/</span>
            <span className="tabular-nums">{project.id}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.subtitle}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-[3px] border border-[#23232b] bg-[#07070a] text-[#efeeea] transition-colors duration-150 hover:border-[#ff4536] hover:text-[#ff4536]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Title & Role */}
        <h3
          id="project-modal-title"
          className="font-[family-name:var(--font-body)] text-[clamp(24px,3.2vw,34px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#efeeea] [text-wrap:balance]"
        >
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-[#8d8c94]">
          Role: <span className="text-[#d9d8d4]">{project.role}</span>
        </p>

        {/* Project Screenshot Preview */}
        {project.screenshotUrl && !imgFailed && (
          <div className="mt-5 overflow-hidden border border-[#23232b] bg-[#07070a]">
            <img
              src={project.screenshotUrl}
              alt={`${project.title} — project preview screenshot`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[16/9] w-full object-cover object-top"
            />
          </div>
        )}

        {/* Impact Metrics Grid */}
        <div className="my-6 grid grid-cols-1 gap-[1px] border border-[#23232b] bg-[#23232b] sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="bg-[#07070a] p-4">
              <b className="block font-[family-name:var(--font-body)] text-xl font-extrabold leading-none tracking-[-0.02em] text-[#ff4536] tabular-nums">
                {metric.value}
              </b>
              <span className="mt-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#8d8c94]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#23232b] pb-6 sm:grid-cols-2">
          <div>
            <h4 className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff4536]">
              01. The Challenge
            </h4>
            <p className="text-sm leading-[1.65] text-[#cfcec9]">
              {project.challenge}
            </p>
          </div>
          <div>
            <h4 className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff4536]">
              02. Approach & Impact
            </h4>
            <p className="text-sm leading-[1.65] text-[#cfcec9]">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Highlights */}
        <div className="border-b border-[#23232b] py-5">
          <h4 className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]">
            Key Engineering Highlights
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm leading-[1.55] text-[#d9d8d4]"
              >
                <span className="mt-0.5 font-mono text-[11px] font-bold text-[#ff4536] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack & Primary Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#8d8c94]">
            {project.stack.map((tech, idx) => (
              <React.Fragment key={tech}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span className="text-[#d9d8d4]">{tech}</span>
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[3px] border border-[#ff4536] bg-[#ff4536] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-opacity duration-150 hover:opacity-90"
              >
                View on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[3px] border border-[#23232b] bg-[#07070a] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#efeeea] transition-colors duration-150 hover:border-[#ff4536]"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Monograph Paging Footer (Prev / Index / Next + Arrow Key Support) */}
        {hasMultiple && (
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#23232b] pt-4">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[3px] border border-[#23232b] bg-[#07070a] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#efeeea] transition-colors duration-150 hover:border-[#ff4536] hover:text-[#ff4536]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>

            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8d8c94] tabular-nums">
              {String(currentIdx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              <span className="hidden sm:inline"> · Use ← → keys</span>
            </span>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[3px] border border-[#23232b] bg-[#07070a] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#efeeea] transition-colors duration-150 hover:border-[#ff4536] hover:text-[#ff4536]"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
