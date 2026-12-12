import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { soundEngine } from '../utils/soundEngine';

export const FlagshipSection: React.FC = () => {
  const { flagship } = PORTFOLIO_CONFIG;
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [activeFlowIdx, setActiveFlowIdx] = useState(0);
  const [activeRole, setActiveRole] = useState<'customer' | 'artisan'>('customer');

  const activeLayer = flagship.layers[activeLayerIdx] ?? flagship.layers[0];
  const activeStep = flagship.orderFlow[activeFlowIdx] ?? flagship.orderFlow[0];
  const activePerspective =
    flagship.perspectives.find((p) => p.role === activeRole) ?? flagship.perspectives[0];

  const flowProgressPct =
    flagship.orderFlow.length > 1
      ? (activeFlowIdx / (flagship.orderFlow.length - 1)) * 100
      : 100;

  return (
    <section id="flagship" className="pt-[clamp(56px,9vw,120px)]">
      {/* Chapter header rule */}
      <div
        data-agent-block="true"
        data-agent-label="SECTION"
        data-agent-mode="rv"
        className="mb-8 flex items-center justify-between gap-4 border-t border-[#23232b] pt-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]"
      >
        <span>02.00 — Flagship</span>
        <span className="tabular-nums">Index 02 / 04</span>
      </div>

      <span
        data-agent-block="true"
        data-agent-label="LABEL"
        data-agent-mode="rv"
        className="mb-2.5 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff4536]"
      >
        {flagship.eyebrow}
      </span>

      <h2
        data-agent-block="true"
        data-agent-label="TITLE"
        data-agent-mode="type"
        className="mb-4 font-[family-name:var(--font-body)] text-[clamp(34px,5.4vw,72px)] font-extrabold leading-none tracking-[-0.04em] text-[#efeeea] [text-wrap:balance]"
      >
        {flagship.heading}
      </h2>

      <p
        data-agent-block="true"
        data-agent-label="TEXT"
        data-agent-mode="rv"
        className="mb-10 max-w-[56ch] text-[15.5px] text-[#8d8c94] [text-wrap:pretty]"
      >
        {flagship.subtitle}
      </p>

      {/* Main Flagship Showcase Card */}
      <div className="flagship-frame relative border border-[#23232b] bg-[#0d0d12] p-5 sm:p-8 lg:p-10">
        <span
          data-agent-block="true"
          data-agent-label="LABEL"
          data-agent-mode="rv"
          className="mb-4 inline-block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff4536]"
        >
          {flagship.badge}
        </span>

        <h3
          data-agent-block="true"
          data-agent-label="TITLE"
          data-agent-mode="type"
          className="mb-3.5 font-[family-name:var(--font-body)] text-[clamp(24px,3.4vw,40px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#efeeea] [text-wrap:balance]"
        >
          {flagship.title}
        </h3>

        <p
          data-agent-block="true"
          data-agent-label="TEXT"
          data-agent-mode="rv"
          className="mb-3 max-w-[78ch] text-[15px] leading-[1.68] text-[#cfcec9]"
        >
          {flagship.summary}
        </p>

        <p className="mb-8 font-mono text-[11px] font-medium tracking-[0.06em] text-[#8d8c94]">
          {flagship.teamLine}
        </p>

        {/* Hairline KPI Strip */}
        <div
          data-agent-block="true"
          data-agent-label="STATISTIC"
          data-agent-mode="rv"
          className="mb-10 grid grid-cols-1 gap-[1px] border border-[#23232b] bg-[#23232b] sm:grid-cols-3"
        >
          {flagship.kpis.map((kpi) => (
            <div key={kpi.label} className="bg-[#0d0d12] p-4.5 sm:p-5">
              <b className="block font-[family-name:var(--font-body)] text-[clamp(26px,3.4vw,42px)] font-extrabold leading-none tracking-[-0.03em] text-[#ff4536] tabular-nums">
                {kpi.value}
              </b>
              <span className="mt-2 block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#8d8c94]">
                {kpi.label}
              </span>
            </div>
          ))}
        </div>

        {/* Interactive 7-Step Escrow Order Flow Pipeline */}
        <div
          data-agent-block="true"
          data-agent-label="PIPELINE"
          data-agent-mode="rv"
          className="mb-10 border-t border-[#23232b] pt-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
            <span className="text-[#efeeea]">Interactive Order Flow · Escrow-Secured</span>
            <span className="text-[#8d8c94] tabular-nums">
              Step {activeStep.step} / 07 — Click any stage
            </span>
          </div>

          {/* Horizontal clickable step track */}
          <div className="thin-scrollbar relative overflow-x-auto pb-3">
            <div className="relative grid min-w-[600px] grid-cols-7 gap-2">
              {/* Background & active crimson connector rails */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[18px] right-[7%] left-[7%] h-[1px] bg-[#23232b]"
              />
              <div
                aria-hidden="true"
                style={{ width: `${flowProgressPct * 0.86}%` }}
                className="pointer-events-none absolute top-[18px] left-[7%] h-[2px] bg-[#ff4536] transition-[width] duration-250 ease-out"
              />

              {flagship.orderFlow.map((item, idx) => {
                const isSelected = idx === activeFlowIdx;
                const isCompleted = idx < activeFlowIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      soundEngine.play('click');
                      setActiveFlowIdx(idx);
                    }}
                    className="group relative z-10 flex cursor-pointer flex-col items-center gap-2 text-center focus-visible:outline-none"
                  >
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-[3px] border font-mono text-[11px] font-bold tabular-nums transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#ff4536] bg-[#ff4536] text-white shadow-[0_0_20px_rgba(255,69,54,0.35)]'
                          : isCompleted
                            ? 'border-[#ff4536] bg-[#07070a] text-[#ff4536]'
                            : 'border-[#23232b] bg-[#07070a] text-[#8d8c94] group-hover:border-[#3a3a45] group-hover:text-[#efeeea]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors ${
                        isSelected
                          ? 'text-[#efeeea]'
                          : isCompleted
                            ? 'text-[#cfcec9]'
                            : 'text-[#8d8c94] group-hover:text-[#efeeea]'
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Specification Strip */}
          <div
            key={activeStep.step}
            className="animate-panel-swap mt-4 flex flex-col justify-between gap-4 border border-[#23232b] bg-[#07070a] p-5 sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <div className="mb-1 flex flex-wrap items-center gap-x-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]">
                <span className="text-[#ff4536] tabular-nums">Stage {activeStep.step}</span>
                <span aria-hidden="true">·</span>
                <span>Owner: {activeStep.actor}</span>
              </div>
              <h4 className="text-base font-bold text-[#efeeea]">{activeStep.title}</h4>
              <p className="mt-1 max-w-[68ch] text-sm leading-[1.6] text-[#cfcec9]">
                {activeStep.detail}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.play('click');
                setActiveFlowIdx((prev) => (prev + 1) % flagship.orderFlow.length);
              }}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap rounded-[3px] border border-[#23232b] bg-[#0d0d12] px-3.5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#efeeea] transition-colors duration-150 hover:border-[#ff4536] hover:text-[#ff4536] sm:self-center"
            >
              {activeFlowIdx === flagship.orderFlow.length - 1 ? 'Restart Flow' : 'Next Stage'}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Customer vs. Artisan Role-Split Switcher */}
        <div
          data-agent-block="true"
          data-agent-label="PERSPECTIVE"
          data-agent-mode="rv"
          className="mb-10 border-t border-[#23232b] pt-8"
        >
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff4536]">
                Two-Sided Marketplace
              </span>
              <h4 className="mt-1 text-lg font-extrabold tracking-[-0.02em] text-[#efeeea]">
                Same Order, Two Tailored Experiences
              </h4>
            </div>

            <div
              role="group"
              aria-label="Switch marketplace perspective"
              className="inline-flex w-fit shrink-0 border border-[#23232b] bg-[#07070a] p-1"
            >
              {flagship.perspectives.map((item) => {
                const selected = item.role === activeRole;
                return (
                  <button
                    key={item.role}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      soundEngine.play('click');
                      setActiveRole(item.role);
                    }}
                    className={`shrink-0 cursor-pointer whitespace-nowrap px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-colors duration-150 ${
                      selected
                        ? 'bg-[#ff4536] text-white'
                        : 'text-[#8d8c94] hover:text-[#efeeea]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div key={activePerspective.role} className="animate-panel-swap">
            <p className="mb-5 max-w-[70ch] text-sm leading-[1.65] text-[#cfcec9]">
              <strong className="font-bold text-[#efeeea]">{activePerspective.headline}</strong>{' '}
              {activePerspective.summary}
            </p>

            <div className="grid grid-cols-1 border-t border-l border-[#23232b] md:grid-cols-3">
              {activePerspective.steps.map((step, idx) => (
                <div
                  key={step.title}
                  className="border-r border-b border-[#23232b] bg-[#07070a] p-4.5"
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff4536] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h5 className="mt-1.5 text-sm font-bold text-[#efeeea]">{step.title}</h5>
                  <p className="mt-1.5 text-xs leading-[1.6] text-[#8d8c94]">{step.detail}</p>
                </div>
              ))}
            </div>

            <p className="mt-3.5 font-mono text-[11px] font-medium text-[#8d8c94]">
              <span className="text-[#ff4536]">Core Guarantee ·</span> {activePerspective.promise}
            </p>
          </div>
        </div>

        {/* System Layer Explorer Header */}
        <div
          data-agent-block="true"
          data-agent-label="LABEL"
          data-agent-mode="rv"
          className="mb-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#23232b] pt-8 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#8d8c94]"
        >
          <span>System Layer</span>
          <span>Click a layer to see details</span>
        </div>

        {/* Interactive Layer Tabs */}
        <div
          role="tablist"
          aria-label="Flagship system architecture layers"
          data-agent-block="true"
          data-agent-label="TABS"
          data-agent-mode="rv"
          className="thin-scrollbar mb-5 flex gap-2 overflow-x-auto pb-2.5"
        >
          {flagship.layers.map((layer, idx) => {
            const isActive = idx === activeLayerIdx;
            return (
              <button
                key={layer.code}
                type="button"
                role="tab"
                id={`layer-tab-${layer.code}`}
                aria-selected={isActive}
                aria-controls={`layer-panel-${layer.code}`}
                onClick={() => {
                  soundEngine.play('click');
                  setActiveLayerIdx(idx);
                }}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-[3px] border px-3.5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] transition-colors duration-150 ${
                  isActive
                    ? 'border-[#ff4536] bg-[#ff4536] text-white'
                    : 'border-[#23232b] bg-[#07070a] text-[#8d8c94] hover:border-[#3a3a45] hover:text-[#efeeea]'
                }`}
              >
                {layer.code}: {layer.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Active Layer Detail Panel */}
        <div
          key={activeLayer.code}
          id={`layer-panel-${activeLayer.code}`}
          role="tabpanel"
          aria-labelledby={`layer-tab-${activeLayer.code}`}
          aria-live="polite"
          data-agent-block="true"
          data-agent-label="PANEL"
          data-agent-mode="rv"
          className="animate-panel-swap min-h-[132px] border-t border-[#23232b] pt-5"
        >
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff4536] tabular-nums">
            Layer {activeLayer.code.slice(1).padStart(2, '0')} · {activeLayer.shortTitle}
          </span>
          <h4 className="mt-1.5 mb-2 text-[clamp(18px,2vw,24px)] font-bold tracking-[-0.02em] text-[#efeeea]">
            {activeLayer.headline}
          </h4>
          <p className="max-w-[72ch] text-[15px] leading-[1.65] text-[#cfcec9]">
            {activeLayer.description}
          </p>

          {/* Clean unboxed capability metadata */}
          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#8d8c94]">
            {activeLayer.capabilities.map((cap, idx) => (
              <React.Fragment key={cap}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#ff4536]">
                    ·
                  </span>
                )}
                <span>{cap}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
