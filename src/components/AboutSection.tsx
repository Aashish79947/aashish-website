import React from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

export const AboutSection: React.FC = () => {
  const { about } = PORTFOLIO_CONFIG;

  return (
    <section id="about" className="pt-[clamp(56px,9vw,120px)]">
      {/* Chapter header rule */}
      <div
        data-agent-block="true"
        data-agent-label="SECTION"
        data-agent-mode="rv"
        className="mb-8 flex items-center justify-between gap-4 border-t border-[#23232b] pt-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]"
      >
        <span>01.00 — About</span>
        <span className="tabular-nums">Index 01 / 04</span>
      </div>

      <span
        data-agent-block="true"
        data-agent-label="LABEL"
        data-agent-mode="rv"
        className="mb-2.5 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff4536]"
      >
        {about.eyebrow}
      </span>

      <h2
        data-agent-block="true"
        data-agent-label="TITLE"
        data-agent-mode="type"
        className="mb-6 font-[family-name:var(--font-body)] text-[clamp(34px,5.4vw,72px)] font-extrabold leading-none tracking-[-0.04em] text-[#efeeea] [text-wrap:balance]"
      >
        {about.heading}
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-[clamp(28px,5vw,80px)]">
        {/* Biography + Editorial pull quote */}
        <div>
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              data-agent-block="true"
              data-agent-label="TEXT"
              data-agent-mode="rv"
              className="mb-4.5 text-[15.5px] leading-[1.7] text-[#cfcec9] [text-wrap:pretty]"
            >
              {paragraph}
            </p>
          ))}

          <blockquote
            data-agent-block="true"
            data-agent-label="QUOTE"
            data-agent-mode="type"
            className="mt-8 border-t border-b border-[#23232b] py-5 text-[clamp(18px,2.1vw,23px)] font-bold leading-[1.4] tracking-[-0.015em] text-[#efeeea]"
          >
            <span className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#ff4536]">
              Guiding Principle
            </span>
            {about.pullQuote}
          </blockquote>
        </div>

        {/* 3 Journey Milestones */}
        <div className="flex flex-col">
          {about.principles.map((principle, index) => (
            <div
              key={principle.code}
              data-agent-block="true"
              data-agent-label="ITEM"
              data-agent-mode="rv"
              className={`grid grid-cols-[44px_1fr] gap-x-3.5 gap-y-1 border-b border-[#23232b] py-4.5 ${
                index === 0 ? 'pt-0' : ''
              }`}
            >
              <span className="row-span-2 pt-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff4536] tabular-nums">
                {principle.code}
              </span>
              <h3 className="text-[15px] font-bold text-[#efeeea]">
                {principle.title}
              </h3>
              <p className="text-[13.5px] leading-[1.55] text-[#8d8c94]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Toolkit & Core CS Hairline Strip */}
      <div
        data-agent-block="true"
        data-agent-label="TOOLKIT"
        data-agent-mode="rv"
        className="mt-12 grid grid-cols-1 border-t border-l border-[#23232b] sm:grid-cols-2 lg:grid-cols-4"
      >
        {about.skillGroups.map((group) => (
          <div
            key={group.category}
            className="flex flex-col gap-2.5 border-r border-b border-[#23232b] bg-[#0d0d12] p-5"
          >
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff4536]">
              {group.category}
            </span>
            <p className="text-xs leading-[1.55] text-[#8d8c94]">{group.summary}</p>
            <div className="mt-auto pt-2 font-mono text-[11px] leading-[1.7] text-[#efeeea]">
              {group.items.join(' · ')}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
