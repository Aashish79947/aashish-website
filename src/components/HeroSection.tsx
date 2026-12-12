import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { downloadResume } from '../utils/downloadResume';
import { soundEngine } from '../utils/soundEngine';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  giantRef?: React.RefObject<HTMLHeadingElement | null>;
}

function formatKozhikodeTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return date.toLocaleTimeString();
  }
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, giantRef }) => {
  const { profile, stats, focusAreas } = PORTFOLIO_CONFIG;
  const internalGiantRef = useRef<HTMLHeadingElement | null>(null);
  const headingRef = giantRef ?? internalGiantRef;
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);

  const [imgError, setImgError] = useState(false);
  const [lensActive, setLensActive] = useState(false);
  const [resumeState, setResumeState] = useState<'idle' | 'downloading' | 'done'>('idle');
  const [istTime, setIstTime] = useState<string>(() => formatKozhikodeTime(new Date()));

  const handleDownloadResume = async () => {
    if (resumeState === 'downloading') return;
    setResumeState('downloading');
    try {
      await downloadResume();
      soundEngine.play('chime');
      setResumeState('done');
      window.setTimeout(() => setResumeState('idle'), 2200);
    } catch {
      setResumeState('idle');
    }
  };

  // Live Kozhikode (IST) clock
  useEffect(() => {
    const tick = () => setIstTime(formatKozhikodeTime(new Date()));
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Auto-fit edge-to-edge giant hollow wordmark
  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    let rafId = 0;
    let lastWidth = -1;

    const fitGiant = (force = false) => {
      const parent = el.parentElement;
      if (!parent) return;
      const box = parent.clientWidth;
      if (box <= 0 || (!force && box === lastWidth)) return;
      lastWidth = box;

      el.style.fontSize = '';
      const fs = parseFloat(getComputedStyle(el).fontSize);
      el.style.width = 'max-content';
      const w = el.scrollWidth;
      if (w > 0) {
        el.style.fontSize = `${Math.min(290, ((fs * box) / w) * 0.995)}px`;
      }
    };

    const scheduleFit = (force = false) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => fitGiant(force));
    };

    scheduleFit(true);

    const ro = new ResizeObserver(() => scheduleFit(false));
    if (el.parentElement) ro.observe(el.parentElement);

    const onResize = () => scheduleFit(false);
    window.addEventListener('resize', onResize);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => scheduleFit(true));
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [headingRef]);

  // Cursor-tracked color reveal spotlight over crimson duotone portrait
  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = portraitRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--lens-x', `${x.toFixed(1)}%`);
    el.style.setProperty('--lens-y', `${y.toFixed(1)}%`);
    if (!lensActive) setLensActive(true);
  };

  const handlePortraitLeave = () => {
    setLensActive(false);
  };

  // Tactile subtle magnetic pull on primary CTA
  const handleMagneticMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ctaRef.current;
    if (!el || e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 5;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 4;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMagneticLeave = () => {
    if (ctaRef.current) {
      ctaRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <header className="relative pt-10 pb-10 sm:pt-14 lg:pt-[clamp(40px,7vw,90px)]">
      {/* Edge-to-edge hollow crimson wordmark */}
      <h1
        ref={headingRef}
        data-agent-block="true"
        data-agent-label="TITLE"
        data-agent-mode="glitch"
        aria-label={profile.heroDisplayTitle}
        className="giant-wordmark m-0 text-[clamp(72px,21.5vw,290px)]"
      >
        {profile.heroDisplayTitle}
      </h1>

      {/* Handwritten tilted greeting overlapping baseline */}
      <span
        data-agent-block="true"
        data-agent-label="TEXT"
        data-agent-mode="rv"
        className="relative -mt-[0.75em] ml-[0.25em] inline-block -rotate-4 font-[family-name:var(--font-script)] text-[clamp(28px,4vw,44px)] leading-none text-[#efeeea] sm:-mt-[0.9em] sm:ml-[0.3em]"
      >
        {profile.greeting}
      </span>

      {/* 3-column architectural hero grid */}
      <div className="mt-3 grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.8fr)_minmax(0,0.7fr)] lg:gap-[clamp(24px,4vw,56px)]">
        {/* Column 1: Name block, role, live IST timezone, bio, magnetic CTA, KPI stats */}
        <div className="min-w-0">
          <h2
            data-agent-block="true"
            data-agent-label="NAME"
            data-agent-mode="pop"
            className="mb-4 inline-block max-w-full bg-[#ff4536] px-[0.22em] pt-[0.1em] pb-[0.04em] font-[family-name:var(--font-display)] text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.05] text-white [text-wrap:balance]"
          >
            {profile.name}
          </h2>

          {/* Clean unboxed role & live Kozhikode timezone metadata */}
          <div
            data-agent-block="true"
            data-agent-label="LABEL"
            data-agent-mode="rv"
            className="mb-5 space-y-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.13em]"
          >
            <div className="text-[#efeeea]">{profile.role}</div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-medium text-[#8d8c94]">
              <span>Kozhikode, Kerala</span>
              <span aria-hidden="true" className="text-[#ff4536]">
                ·
              </span>
              <span className="tabular-nums text-[#cfcec9]">{istTime} IST</span>
              <span aria-hidden="true" className="text-[#ff4536]">
                ·
              </span>
              <span>{profile.availabilityLabel}</span>
            </div>
          </div>

          <p
            data-agent-block="true"
            data-agent-label="CONTENT"
            data-agent-mode="type"
            className="mb-7 max-w-[46ch] text-[clamp(15px,1.5vw,18px)] font-medium leading-[1.6] text-[#d9d8d4] [text-wrap:pretty]"
          >
            {profile.bio}
          </p>

          <div
            data-agent-block="true"
            data-agent-label="BUTTON"
            data-agent-mode="rv"
            className="mb-9 flex flex-wrap gap-3"
          >
            <button
              ref={ctaRef}
              type="button"
              onClick={() => onNavigate('contact')}
              onPointerMove={handleMagneticMove}
              onPointerLeave={handleMagneticLeave}
              className="shrink-0 cursor-pointer whitespace-nowrap rounded-[3px] border border-[#ff4536] bg-[#ff4536] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-[transform,box-shadow] duration-150 hover:shadow-[0_8px_30px_rgba(255,69,54,0.38)]"
            >
              Get Started →
            </button>
            <button
              type="button"
              onClick={handleDownloadResume}
              className="inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap rounded-[3px] border border-[#23232b] bg-[#0d0d12] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#efeeea] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#ff4536]"
            >
              {resumeState === 'downloading'
                ? 'Preparing PDF…'
                : resumeState === 'done'
                  ? 'Resume Downloaded ✓'
                  : 'Download Resume ↓'}
            </button>
          </div>

          <div
            data-agent-block="true"
            data-agent-label="STATISTIC"
            data-agent-mode="rv"
            className="flex flex-wrap gap-x-8 gap-y-4"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <b className="block font-[family-name:var(--font-body)] text-[clamp(22px,2.6vw,32px)] font-extrabold leading-none text-[#ff4536] tabular-nums">
                  {stat.value}
                </b>
                <span className="mt-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#8d8c94]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: 4:5 Duotone Portrait with Cursor-Tracked Natural Color Lens */}
        <div
          ref={portraitRef}
          id="hero-photo"
          data-agent-block="true"
          data-agent-label="PICTURE"
          data-agent-mode="photo"
          data-lens-active={lensActive ? 'true' : 'false'}
          onPointerMove={handlePortraitMove}
          onPointerLeave={handlePortraitLeave}
          className="portrait-frame relative aspect-[4/5] w-full max-w-[340px] cursor-crosshair overflow-hidden border border-[#ff4536] md:max-w-full"
        >
          {!imgError ? (
            <>
              {/* Base crimson duotone multiply print layer */}
              <img
                src={profile.photoUrl}
                alt={`Portrait of ${profile.brand}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="portrait-img portrait-crop absolute inset-0 h-full w-full object-cover"
              />
              {/* Untransformed cursor-tracked spotlight mask wrapping identically framed color layer */}
              <div
                aria-hidden="true"
                className="portrait-lens-mask absolute inset-0 z-[1] overflow-hidden"
              >
                <img
                  src={profile.photoUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="portrait-crop absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0d12] p-6 text-center">
              <span className="font-[family-name:var(--font-display)] text-5xl tracking-wider text-[#ff4536]">
                {profile.initials}
              </span>
              <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d8c94]">
                {profile.brand}
              </span>
            </div>
          )}

          {/* Subtle scanlines */}
          <div
            aria-hidden="true"
            className="portrait-scanlines pointer-events-none absolute inset-0 z-[2]"
          />

          {/* Bottom-left availability caption */}
          <span className="absolute right-2.5 bottom-2.5 left-2.5 z-[3] inline-flex w-fit max-w-[calc(100%-20px)] items-center border border-[#ff4536] bg-[#07070a]/95 px-2.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.13em] text-[#ff4536]">
            {profile.photoTag}
          </span>
        </div>

        {/* Column 3: Focus Index Sidebar */}
        <aside
          id="focus"
          data-agent-block="true"
          data-agent-label="CARD"
          data-agent-mode="rv"
          aria-label="Core engineering focus areas"
          className="flex flex-col border border-[#23232b] bg-[#0d0d12] md:col-span-2 lg:col-span-1"
        >
          {focusAreas.map((area, idx) => (
            <article
              key={area.index}
              className={`px-4.5 py-4 transition-colors duration-150 hover:bg-[#13131a] ${
                idx < focusAreas.length - 1 ? 'border-b border-[#23232b]' : ''
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]">
                <span className="tabular-nums">{area.index}.</span>
                <span>{area.discipline}</span>
              </div>
              <h3 className="mb-1 text-[15px] font-extrabold tracking-[-0.01em] text-[#efeeea]">
                {area.title}
              </h3>
              <p className="text-[12.5px] leading-[1.55] text-[#8d8c94]">
                {area.description}
              </p>
            </article>
          ))}
        </aside>
      </div>
    </header>
  );
};
