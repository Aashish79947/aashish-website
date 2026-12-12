import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Copy,
  Download,
  FolderOpen,
  RotateCcw,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../data/portfolioConfig';
import { downloadResume } from '../utils/downloadResume';
import { soundEngine } from '../utils/soundEngine';

interface CommandPaletteProps {
  open: boolean;
  soundEnabled: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onReplayTour: () => void;
  onCopyEmail: () => void;
  onToggleSound: () => void;
}

interface CommandEntry {
  id: string;
  group: 'Sections' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  soundEnabled,
  onClose,
  onNavigate,
  onSelectProject,
  onReplayTour,
  onCopyEmail,
  onToggleSound,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const commands = useMemo<CommandEntry[]>(() => {
    const sectionItems: CommandEntry[] = [
      {
        id: 'sec-top',
        group: 'Sections',
        label: 'Hero & Overview',
        hint: '#top',
        keywords: 'home hero intro portfolio top',
        icon: <Compass className="h-3.5 w-3.5" />,
        run: () => onNavigate('top'),
      },
      {
        id: 'sec-about',
        group: 'Sections',
        label: 'About, Journey & Toolkit',
        hint: '01.00',
        keywords: 'about bio education ktu skills react c python node',
        icon: <Compass className="h-3.5 w-3.5" />,
        run: () => onNavigate('about'),
      },
      {
        id: 'sec-flagship',
        group: 'Sections',
        label: 'NOOL Startup Showcase',
        hint: '02.00',
        keywords: 'nool flagship startup embroidery kerala escrow ksum artisan',
        icon: <Compass className="h-3.5 w-3.5" />,
        run: () => onNavigate('flagship'),
      },
      {
        id: 'sec-matrix',
        group: 'Sections',
        label: 'Project Matrix',
        hint: '03.00',
        keywords: 'projects matrix work portfolio code',
        icon: <Compass className="h-3.5 w-3.5" />,
        run: () => onNavigate('matrix'),
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        label: 'Contact & Socials',
        hint: '04.00',
        keywords: 'contact email hire internship freelance',
        icon: <Compass className="h-3.5 w-3.5" />,
        run: () => onNavigate('contact'),
      },
    ];

    const projectItems: CommandEntry[] = PORTFOLIO_CONFIG.matrix.projects.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      label: `${project.title} — ${project.subtitle}`,
      hint: project.id,
      keywords: `${project.title} ${project.subtitle} ${project.category} ${project.stack.join(' ')}`,
      icon: <FolderOpen className="h-3.5 w-3.5" />,
      run: () => onSelectProject(project),
    }));

    const actionItems: CommandEntry[] = [
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy Email (${PORTFOLIO_CONFIG.profile.email})`,
        hint: 'Clipboard',
        keywords: 'copy email mail contact address',
        icon: <Copy className="h-3.5 w-3.5" />,
        run: () => onCopyEmail(),
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: 'PDF',
        keywords: 'resume cv download pdf hire',
        icon: <Download className="h-3.5 w-3.5" />,
        run: () => {
          soundEngine.play('chime');
          void downloadResume();
        },
      },
      {
        id: 'act-sound',
        group: 'Actions',
        label: soundEnabled ? 'Mute Precision Sound Effects' : 'Enable Precision Sound Effects',
        hint: soundEnabled ? 'SFX On' : 'SFX Off',
        keywords: 'sound audio sfx mute unmute click chime',
        icon: soundEnabled ? (
          <Volume2 className="h-3.5 w-3.5" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" />
        ),
        run: () => onToggleSound(),
      },
      {
        id: 'act-replay',
        group: 'Actions',
        label: 'Replay Multi-Agent Build Intro',
        hint: 'Animation',
        keywords: 'replay agent animation cursors tour build',
        icon: <RotateCcw className="h-3.5 w-3.5" />,
        run: () => onReplayTour(),
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile (Aashish79947)',
        hint: 'External',
        keywords: 'github code repos open source',
        icon: <ArrowUpRight className="h-3.5 w-3.5" />,
        run: () => {
          const link = document.createElement('a');
          link.href = 'https://github.com/Aashish79947';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          document.body.appendChild(link);
          link.click();
          link.remove();
        },
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [onCopyEmail, onNavigate, onReplayTour, onSelectProject, onToggleSound, soundEnabled]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => inputRef.current?.focus(), 10);

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  const execute = (item: CommandEntry) => {
    if (item.id !== 'act-sound' && item.id !== 'act-copy-email' && item.id !== 'act-resume') {
      soundEngine.play(item.group === 'Projects' ? 'shutter' : 'nav');
    }
    onClose();
    item.run();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      className="fixed inset-0 z-[98] flex items-start justify-center bg-[#07070a]/80 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="flagship-frame animate-modal-enter relative w-full max-w-xl overflow-hidden border border-[#23232b] bg-[#0d0d12] shadow-2xl">
        {/* Search Input Row */}
        <div className="flex items-center gap-3 border-b border-[#23232b] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#ff4536]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, inspect a project, copy email, or download resume..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[#efeeea] placeholder-[#8d8c94] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-[3px] border border-[#23232b] text-[#8d8c94] hover:border-[#ff4536] hover:text-[#efeeea]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[55vh] overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs uppercase tracking-[0.12em] text-[#8d8c94]">
              No matching commands for “{query}”
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
              const showGroupHeader = item.group !== prevGroup;

              return (
                <React.Fragment key={item.id}>
                  {showGroupHeader && (
                    <div className="px-4 pt-3 pb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => execute(item)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-100 ${
                      isSelected
                        ? 'bg-[#ff4536]/15 text-[#efeeea]'
                        : 'text-[#cfcec9] hover:bg-[#12121a]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span
                        className={
                          isSelected ? 'text-[#ff4536]' : 'text-[#8d8c94]'
                        }
                      >
                        {item.icon}
                      </span>
                      <span className="truncate text-sm font-medium">{item.label}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#8d8c94] tabular-nums">
                      {item.hint}
                    </span>
                  </button>
                </React.Fragment>
              );
            })
          )}
        </div>

        {/* Footer keyboard legend */}
        <div className="flex items-center justify-between border-t border-[#23232b] bg-[#07070a] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8d8c94]">
          <span>↑↓ Navigate · ↵ Select · ESC Close</span>
          <span className="text-[#ff4536]">⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
};
