import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

export type NavSectionId = 'top' | 'about' | 'flagship' | 'matrix' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: string) => void;
  onOpenCommand: () => void;
}

const NAV_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'flagship', label: 'NOOL' },
  { id: 'matrix', label: 'Projects' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenCommand,
}) => {
  const { initials, brand } = PORTFOLIO_CONFIG.profile;
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <nav
      data-agent-block="true"
      data-agent-label="NAVIGATION"
      data-agent-mode="rv"
      aria-label="Primary navigation"
      className="sticky top-0 z-50 border-b border-[#23232b] bg-[#07070a]/88 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Brand lockup (single line) */}
        <a
          href="#top"
          onClick={(e) => handleAnchorClick(e, 'top')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-extrabold tracking-[0.04em] text-[#efeeea] transition-opacity hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="grid h-7 w-7 shrink-0 place-items-center rounded-[3px] bg-[#ff4536] font-mono text-xs font-bold text-white"
          >
            {initials}
          </span>
          <span className="text-[15px]">{brand}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links with crimson scroll-spy indicator */}
        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleAnchorClick(e, link.id)}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[#efeeea]'
                      : 'text-[#8d8c94] hover:text-[#efeeea]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 -bottom-0.5 left-0 h-[2px] origin-left bg-[#ff4536] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Zone 3: Single primary action (+ compact mobile menu toggle on <md) */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className={`shrink-0 whitespace-nowrap border-b pb-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-opacity duration-150 hover:opacity-80 ${
              activeSection === 'contact'
                ? 'border-[#efeeea] text-[#efeeea]'
                : 'border-[#ff4536] text-[#ff4536]'
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-[3px] border border-[#23232b] bg-[#0d0d12] text-[#efeeea] transition-colors hover:border-[#ff4536] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#23232b] bg-[#0d0d12] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#23232b]">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleAnchorClick(e, link.id)}
                    className={`flex items-center justify-between py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] ${
                      isActive ? 'text-[#ff4536]' : 'text-[#efeeea]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="text-[10px]">Current</span>}
                  </a>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="flex w-full cursor-pointer items-center justify-between py-3 text-left font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#8d8c94] hover:text-[#efeeea]"
              >
                <span>Quick Command</span>
                <span className="text-[10px] text-[#ff4536]">⌘K</span>
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};
