
import React, { useState, useEffect } from 'react';
import { EngineState } from '../types';

interface Props {
  state: EngineState;
}

export const StatusDisplay: React.FC<Props> = ({ state }) => {
  const [metrics, setMetrics] = useState({
    cpu: 4,
    mem: 88,
    coherence: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      if (state.isActive) {
        setMetrics({
          cpu: Math.floor(Math.random() * 8) + 12,
          mem: Math.floor(Math.random() * 2) + 94,
          coherence: Math.min(100, metrics.coherence + Math.random() * 2.5)
        });
      } else {
        setMetrics({
          cpu: Math.floor(Math.random() * 2) + 1,
          mem: 12,
          coherence: Math.max(0, metrics.coherence - 12)
        });
      }
    }, 1200);
    return () => clearInterval(interval);
  }, [state.isActive, metrics.coherence]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      <StatusItem label="Sanctum_Anchor" value={state.anchor} color="text-violet-400" />
      <StatusItem label="Node_Coherence" value={`${Math.round(metrics.coherence)}%`} color="text-cyan-400" />
      <StatusItem label="Mesh_Saturation" value={`${metrics.mem}%`} color="text-violet-300" />
      <StatusItem label="Engine_Epoch" value={state.isActive ? "SANCTUM_ACTIVE" : "STANDBY"} color={state.isActive ? "text-cyan-400 animate-pulse" : "text-violet-950"} />
    </div>
  );
};

const StatusItem: React.FC<{ label: string, value: string, color: string }> = ({ label, value, color }) => (
  <div className="bg-violet-950/20 border border-violet-900/30 p-4 rounded-xl flex flex-col gap-1 backdrop-blur-sm shadow-inner group hover:border-cyan-500/30 transition-colors">
    <span className="text-[10px] uppercase tracking-widest text-violet-700 mono font-bold group-hover:text-violet-500 transition-colors">{label}</span>
    <span className={`text-xl font-bold mono ${color} tracking-tighter`}>{value}</span>
  </div>
);
