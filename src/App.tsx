import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AgentTourBar } from './components/AgentTourBar';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { FlagshipSection } from './components/FlagshipSection';
import { HeroSection } from './components/HeroSection';
import { MatrixSection } from './components/MatrixSection';
import { Navbar, type NavSectionId } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import {
  PORTFOLIO_CONFIG,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioConfig';
import { useAgentTour } from './hooks/useAgentTour';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>('top');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const visibleProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? PORTFOLIO_CONFIG.matrix.projects
        : PORTFOLIO_CONFIG.matrix.projects.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  const modalProjectList = useMemo(() => {
    if (!activeProject) return visibleProjects;
    const inFiltered = visibleProjects.some((p) => p.id === activeProject.id);
    return inFiltered ? visibleProjects : PORTFOLIO_CONFIG.matrix.projects;
  }, [activeProject, visibleProjects]);

  const handleBeforeReplay = useCallback(() => {
    setActiveProject(null);
    setCommandOpen(false);
    setSelectedCategory('All');
  }, []);

  const tour = useAgentTour(PORTFOLIO_CONFIG.profile.initials, handleBeforeReplay);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      showToast(next ? 'Precision Sound On' : 'Sound Muted');
      return next;
    });
  }, [showToast]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (tour.status === 'building') {
          tour.skipTour(false);
        }
        setActiveProject(null);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tour]);

  // Left-edge crimson vertical scroll progress bar + active section scroll-spy
  useEffect(() => {
    const sectionOrder: NavSectionId[] = ['about', 'flagship', 'matrix', 'contact'];

    const onScroll = () => {
      const bar = progressRef.current;
      if (bar) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        bar.style.transform = `scaleY(${ratio})`;
      }

      const viewportPivot = window.scrollY + window.innerHeight * 0.34;
      let current: NavSectionId = 'top';
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= viewportPivot) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [selectedCategory]);

  // Smooth anchor scrolling that immediately releases any active build tour
  const handleNavigate = useCallback(
    (sectionId: string) => {
      soundEngine.play('nav');
      if (tour.status === 'building') {
        tour.skipTour(false);
      }

      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    },
    [tour],
  );

  const handleCopyEmailFromCommand = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.profile.email);
      soundEngine.play('chime');
      showToast(`Copied ${PORTFOLIO_CONFIG.profile.email}`);
    } catch {
      handleNavigate('contact');
      showToast('Jumped to Contact to copy email');
    }
  }, [handleNavigate, showToast]);

  const handleOpenCommand = useCallback(() => {
    soundEngine.play('nav');
    if (tour.status === 'building') {
      tour.skipTour(false);
    }
    setActiveProject(null);
    setCommandOpen(true);
  }, [tour]);

  return (
    <div className="min-h-screen bg-[#07070a] text-[#efeeea]">
      {/* Left-edge 2px crimson scroll progress bar */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] h-full w-[2px] origin-top scale-y-0 bg-[#ff4536] shadow-[0_0_12px_#ff4536]"
      />

      {/* Sticky 3-zone top navigation with active scroll-spy & mobile drawer */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCommand={handleOpenCommand}
      />

      {/* Main editorial portfolio sections */}
      <main id="top" className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <FlagshipSection />
        <MatrixSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onSelectProject={setActiveProject}
        />
      </main>

      {/* Interactive particle constellation Contact & Footer */}
      <ContactSection />

      {/* Monograph Project Detail Modal with Prev/Next Paging */}
      <ProjectModal
        project={activeProject}
        projects={modalProjectList}
        onSelectProject={setActiveProject}
        onClose={() => setActiveProject(null)}
      />

      {/* Quick Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        open={commandOpen}
        soundEnabled={soundEnabled}
        onClose={() => setCommandOpen(false)}
        onNavigate={handleNavigate}
        onSelectProject={(project) => setActiveProject(project)}
        onReplayTour={tour.replayTour}
        onCopyEmail={handleCopyEmailFromCommand}
        onToggleSound={handleToggleSound}
      />

      {/* Subtle Toast Confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-16 z-[99] border border-[#ff4536] bg-[#0d0d12] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#efeeea] shadow-xl sm:right-6"
        >
          {toast}
        </div>
      )}

      {/* Multi-agent Figma cursors & selection box overlay layer */}
      <div
        ref={tour.overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[85] overflow-hidden"
      />

      {/* Floating bottom multi-agent tour control bar */}
      <AgentTourBar
        status={tour.status}
        layersBuilt={tour.layersBuilt}
        totalLayers={tour.totalLayers}
        activeAgents={tour.activeAgents}
        soundEnabled={soundEnabled}
        onSkip={() => tour.skipTour(true)}
        onReplay={tour.replayTour}
        onOpenCommand={handleOpenCommand}
        onToggleSound={handleToggleSound}
      />
    </div>
  );
}
