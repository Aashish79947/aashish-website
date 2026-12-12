import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AGENT_COLORS } from '../hooks/useAgentTour';

interface AgentTourBarProps {
  status: 'building' | 'exploring';
  layersBuilt: number;
  totalLayers: number;
  activeAgents: number;
  soundEnabled: boolean;
  onSkip: () => void;
  onReplay: () => void;
  onOpenCommand: () => void;
  onToggleSound: () => void;
}

export const AgentTourBar: React.FC<AgentTourBarProps> = ({
  status,
  layersBuilt,
  totalLayers,
  activeAgents,
  soundEnabled,
  onSkip,
  onReplay,
  onOpenCommand,
  onToggleSound,
}) => {
  const percent = Math.min(100, Math.round((layersBuilt / Math.max(1, totalLayers)) * 100));

  return (
    <div
      id="agent-tour-bar"
      role="status"
      aria-live="off"
      className="fixed bottom-3.5 left-1/2 z-[88] flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#23232b] bg-[#0d0d12]/92 py-1.5 pr-2 pl-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#cfcec9] backdrop-blur-md sm:gap-2.5"
    >
      {/* Overlapping agent cursor color dots */}
      <span className="flex items-center" aria-hidden="true">
        {AGENT_COLORS.slice(0, 5).map((color, idx) => (
          <b
            key={color}
            style={{ backgroundColor: color }}
            className={`h-3 w-3 rounded-full border-2 border-[#0d0d12] ${
              idx === 0 ? 'ml-0' : '-ml-1'
            }`}
          />
        ))}
      </span>

      <span className="hidden tabular-nums sm:inline">{activeAgents} agents</span>

      <span className="hidden tabular-nums md:inline">
        {layersBuilt} / {totalLayers} layers
      </span>

      {/* Crimson progress bar */}
      <span
        aria-hidden="true"
        className="hidden h-[3px] w-[64px] overflow-hidden rounded-[3px] bg-[#23232b] sm:block"
      >
        <span
          style={{ width: `${percent}%` }}
          className="block h-full bg-[#ff4536] transition-[width] duration-300"
        />
      </span>

      {/* Status pill */}
      <span className="rounded-full bg-[#4aa3ff] px-2.5 py-0.5 text-[#031528]">
        {status === 'building' ? 'Building' : 'Exploring'}
      </span>

      {status === 'building' && (
        <button
          type="button"
          onClick={onSkip}
          className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-[#23232b] bg-[#0d0d12] px-2.5 py-1 text-[#efeeea] transition-colors duration-150 hover:border-[#ff4536]"
        >
          Skip
        </button>
      )}

      <button
        type="button"
        onClick={onReplay}
        className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-[#23232b] bg-[#0d0d12] px-2.5 py-1 text-[#efeeea] transition-colors duration-150 hover:border-[#ff4536]"
      >
        Replay
      </button>

      <button
        type="button"
        onClick={onToggleSound}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? 'Mute UI sound effects' : 'Enable UI sound effects'}
        title={soundEnabled ? 'Sound On — Click to Mute' : 'Sound Off — Click to Enable'}
        className={`inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 transition-colors duration-150 ${
          soundEnabled
            ? 'border-[#ff4536] bg-[#ff4536]/15 text-[#ff4536]'
            : 'border-[#23232b] bg-[#07070a] text-[#8d8c94] hover:border-[#ff4536] hover:text-[#efeeea]'
        }`}
      >
        {soundEnabled ? (
          <Volume2 className="h-3 w-3" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3 w-3" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{soundEnabled ? 'SFX On' : 'SFX'}</span>
      </button>

      <button
        type="button"
        onClick={onOpenCommand}
        aria-label="Open quick command palette"
        title="Quick Command (⌘K)"
        className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-[#23232b] bg-[#07070a] px-2.5 py-1 text-[#ff4536] transition-colors duration-150 hover:border-[#ff4536] hover:bg-[#ff4536] hover:text-white"
      >
        ⌘K
      </button>
    </div>
  );
};
