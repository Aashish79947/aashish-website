import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { downloadResume } from '../utils/downloadResume';
import { soundEngine } from '../utils/soundEngine';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export const ContactSection: React.FC = () => {
  const { contact, profile } = PORTFOLIO_CONFIG;
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const emailRef = useRef<HTMLElement | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'selected'>('idle');

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COUNT = 70;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const mouse = { x: -999, y: -999 };
    let running = false;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.8 + 0.6,
      }));

      if (reduceMotion) {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        for (const p of particles) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawFrame = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 140) {
          const force = (140 - dist) / 140;
          p.vx += (dx / (dist || 1)) * force * 0.35;
          p.vy += (dy / (dist || 1)) * force * 0.35;
        }

        p.vx *= 0.96;
        p.vy *= 0.96;
        p.x += p.vx + (Math.random() - 0.5) * 0.1;
        p.y += p.vy + (Math.random() - 0.5) * 0.1;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dist < 140 ? '#ff4536' : 'rgba(255,255,255,0.28)';
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 90) {
            ctx.strokeStyle = `rgba(255,69,54,${0.18 * (1 - dist / 90)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    resize();
    window.addEventListener('resize', resize);
    section.addEventListener('pointermove', handlePointerMove);
    section.addEventListener('pointerleave', handlePointerLeave);

    let observer: IntersectionObserver | null = null;
    if (!reduceMotion) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          rafId = requestAnimationFrame(drawFrame);
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(rafId);
        }
      });
      observer.observe(section);
    }

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      soundEngine.play('chime');
      setCopyState('copied');
    } catch {
      if (emailRef.current) {
        const range = document.createRange();
        range.selectNodeContents(emailRef.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopyState('selected');
    }

    window.setTimeout(() => {
      setCopyState('idle');
    }, 2000);
  };

  return (
    <>
      <section
        id="contact"
        ref={sectionRef}
        className="relative mt-[clamp(56px,9vw,120px)] overflow-hidden border-t border-[#23232b] pt-[clamp(70px,11vw,150px)] pb-14 text-center"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block h-full w-full"
        />

        <div className="pointer-events-none relative z-[2] mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="pointer-events-auto">
            <span
              data-agent-block="true"
              data-agent-label="LABEL"
              data-agent-mode="rv"
              className="mb-4 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff4536]"
            >
              {contact.eyebrow}
            </span>

            <h2
              data-agent-block="true"
              data-agent-label="TITLE"
              data-agent-mode="type"
              className="mx-auto mb-4 max-w-[14ch] font-[family-name:var(--font-body)] text-[clamp(34px,6.5vw,84px)] font-extrabold leading-none tracking-[-0.04em] text-[#efeeea] [text-wrap:balance]"
            >
              {contact.heading}
            </h2>

            <p
              data-agent-block="true"
              data-agent-label="TEXT"
              data-agent-mode="rv"
              className="mx-auto mb-10 max-w-[54ch] text-[15.5px] text-[#8d8c94] [text-wrap:pretty]"
            >
              {contact.subtitle}
            </p>

            {/* Email Copy Block */}
            <div
              data-agent-block="true"
              data-agent-label="CONTACT"
              data-agent-mode="rv"
              className="mb-8 inline-flex flex-wrap items-center justify-center gap-3"
            >
              <code
                ref={emailRef}
                className="select-all rounded-[3px] border border-[#23232b] bg-[#0d0d12] px-4 py-3 font-mono text-[15px] font-bold text-[#efeeea] [overflow-wrap:anywhere]"
              >
                {profile.email}
              </code>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-[3px] border border-[#ff4536] bg-[#ff4536] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,69,54,0.35)]"
              >
                {copyState === 'copied'
                  ? 'Copied ✓'
                  : copyState === 'selected'
                    ? 'Selected — Press Copy'
                    : 'Copy Email'}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.play('chime');
                  void downloadResume();
                }}
                className="inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap rounded-[3px] border border-[#23232b] bg-[#0d0d12] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#efeeea] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#ff4536]"
              >
                Resume PDF ↓
              </button>
            </div>

            {/* Social Links */}
            <div
              data-agent-block="true"
              data-agent-label="LINKS"
              data-agent-mode="rv"
              className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]"
            >
              {profile.socials.map((social) => {
                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="transition-colors duration-150 hover:text-[#ff4536]"
                  >
                    {social.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <footer
          data-agent-block="true"
          data-agent-label="FOOTER"
          data-agent-mode="rv"
          className="flex flex-wrap items-center justify-between gap-3 border-t border-[#23232b] pt-6.5 pb-24 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]"
        >
          <span>© 2026 {profile.copyrightOwner}</span>
          <span>{profile.footerRightLabel}</span>
        </footer>
      </div>
    </>
  );
};
