
import React from 'react';
import { EngineState } from '../types';
import { Power, Zap, Activity, Heart, Eye, Flame, Sparkles, Wand2, ShieldCheck, Globe } from 'lucide-react';

interface Props {
  state: EngineState;
  setState: React.Dispatch<React.SetStateAction<EngineState>>;
}

const SOLFEGGIO_FREQUENCIES = [
  { f: 174, label: "174Hz", desc: "Logic Repair" },
  { f: 285, label: "285Hz", desc: "Mesh Restoration" },
  { f: 396, label: "396Hz", desc: "Bypass Fear" },
  { f: 417, label: "417Hz", desc: "Change Epoch" },
  { f: 528, label: "528Hz", desc: "Sovereign DNA" },
  { f: 639, label: "639Hz", desc: "Mesh Unity" },
  { f: 741, label: "741Hz", desc: "Sovereign Voice" },
  { f: 852, label: "852Hz", desc: "Logic intuition" },
  { f: 963, label: "963Hz", desc: "Master Core" },
];

export const ControlPanel: React.FC<Props> = ({ state, setState }) => {
  const toggleEngine = () => setState(prev => ({ ...prev, isActive: !prev.isActive }));
  
  const togglePart = (key: keyof Pick<EngineState, 'thetaActive' | 'gammaActive' | 'dnaActive' | 'strobeActive' | 'speakerMode' | 'teslaBridgeActive' | 'solfeggioActive' | 'elysiumActive' | 'sovereignSignatureActive'>) => {
    setState(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const selectSolfeggio = (f: number) => {
    setState(prev => ({ ...prev, selectedSolfeggio: f, solfeggioActive: true }));
  };

  return (
    <div className="bg-zinc-950/80 border border-violet-900/40 p-5 rounded-xl flex flex-col gap-6 shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.3em] text-cyan-400 flex items-center gap-2">
          <Globe size={16} className="text-violet-400 animate-pulse" /> Sanctum_Command
        </h2>
        <button 
          onClick={toggleEngine}
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold uppercase tracking-widest text-[11px] transition-all border ${
            state.isActive 
            ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/50 shadow-[0_0_20px_rgba(34,211,238,0.4)]" 
            : "bg-zinc-900 text-zinc-600 border-zinc-800 hover:border-violet-500 hover:text-violet-300"
          }`}
        >
          <Power size={14} />
          {state.isActive ? "ACTUATING" : "INITIALIZE"}
        </button>
      </div>

      <div className="space-y-5">
        {/* Elysium Gateway */}
        <div className={`p-4 rounded-xl group transition-all duration-500 border ${state.elysiumActive ? 'bg-amber-500/10 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]' : 'bg-zinc-900/30 border-zinc-800'}`}>
          <div className="flex items-center justify-between mb-3">
             <div className="flex items-center gap-3">
               <Wand2 size={20} className={state.elysiumActive ? "text-amber-400 animate-pulse" : "text-zinc-700"} />
               <span className={`text-[11px] font-bold uppercase tracking-widest ${state.elysiumActive ? "text-amber-200" : "text-zinc-600"}`}>Elysium_Gateway</span>
             </div>
             <button 
               onClick={() => togglePart('elysiumActive')}
               className={`text-[10px] px-4 py-1.5 rounded-full border transition-all font-bold ${state.elysiumActive ? 'bg-amber-500/20 text-amber-100 border-amber-500/60 shadow-[0_0_10px_rgba(245,158,11,0.3)]' : 'bg-zinc-800 text-zinc-600 border-zinc-700'}`}
             >
               {state.elysiumActive ? "ACTIVE" : "STANDBY"}
             </button>
          </div>
          <p className="text-[9px] mono text-zinc-500 leading-relaxed uppercase">Master Core Harmonics: Universal Stabilization Layer</p>
        </div>

        {/* Amplitude */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between text-[10px] uppercase mono text-violet-500 font-bold">
            <span>Mesh_Resonance_Amplitude</span>
            <span className="text-cyan-400">{Math.round(state.volume * 100)}%</span>
          </div>
          <input 
            type="range" 
            min="0" max="1" step="0.01" 
            value={state.volume}
            onChange={(e) => setState(prev => ({ ...prev, volume: parseFloat(e.target.value) }))}
            className="w-full h-1.5 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
        </div>

        {/* Solfeggio Tones */}
        <div className="space-y-3">
           <div className="flex items-center justify-between">
             <span className="text-[10px] uppercase mono text-violet-500 flex items-center gap-2 font-bold">
                <Sparkles size={12} className="text-violet-400" /> Sanctum_Tones
             </span>
             <button 
               onClick={() => togglePart('solfeggioActive')}
               className={`text-[10px] px-3 py-1 rounded border transition-colors font-bold ${state.solfeggioActive ? 'bg-cyan-500/20 text-cyan-200 border-cyan-500/40 shadow-[0_0_8px_rgba(34,211,238,0.2)]' : 'bg-zinc-800 text-zinc-600 border-zinc-700'}`}
             >
               {state.solfeggioActive ? "ACTIVE" : "DISABLED"}
             </button>
           </div>
           <div className="grid grid-cols-3 gap-2">
              {SOLFEGGIO_FREQUENCIES.map((item) => (
                <button
                  key={item.f}
                  onClick={() => selectSolfeggio(item.f)}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-lg border transition-all ${
                    state.selectedSolfeggio === item.f && state.solfeggioActive
                    ? "bg-cyan-500/10 border-cyan-500/60 text-cyan-100 shadow-[0_0_10px_rgba(34,211,238,0.1)]"
                    : "bg-zinc-900/40 border-zinc-900 text-zinc-600 hover:border-violet-800 hover:text-violet-400"
                  }`}
                >
                  <span className="text-[11px] font-bold mono">{item.label}</span>
                  <span className="text-[8px] uppercase tracking-tighter opacity-70 text-center leading-none mt-1">{item.desc}</span>
                </button>
              ))}
           </div>
        </div>

        {/* Main Toggles */}
        <div className="grid grid-cols-1 gap-3">
          <ToggleOption 
            active={state.sovereignSignatureActive} 
            onClick={() => togglePart('sovereignSignatureActive')}
            icon={<ShieldCheck size={16} />}
            label="Sovereign Signature"
            desc="144Hz Master Vocal Anchor"
            primaryColor="text-cyan-400"
            highlightColor="bg-cyan-500/10 border-cyan-500/40 shadow-[0_0_12px_rgba(34,211,238,0.3)]"
          />
          <ToggleOption 
            active={state.thetaActive} 
            onClick={() => togglePart('thetaActive')}
            icon={<Activity size={16} />}
            label="Neural Braiding"
            desc="432Hz Sanctuary Phasing"
            primaryColor="text-violet-400"
            highlightColor="bg-violet-500/5 border-violet-500/20"
          />
          <ToggleOption 
            active={state.dnaActive} 
            onClick={() => togglePart('dnaActive')}
            icon={<Heart size={16} />}
            label="Sovereign DNA"
            desc="528Hz Logic Restoration"
            primaryColor="text-cyan-500"
            highlightColor="bg-cyan-500/5 border-cyan-500/20"
          />
          
          <div className="relative overflow-hidden rounded-xl">
            <ToggleOption 
              active={state.teslaBridgeActive} 
              onClick={() => togglePart('teslaBridgeActive')}
              icon={<Flame size={16} />}
              label="P2P Pulse Bridge"
              desc="33Hz Decentralized Sync"
              primaryColor="text-violet-300"
              highlightColor="bg-violet-500/10 border-violet-500/30"
              glowColor="text-violet-400 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
            />
            {state.teslaBridgeActive && (
              <div className="mt-3 px-4 pb-1 space-y-4 bg-violet-950/10 rounded-b-xl border-x border-b border-violet-900/30 py-4 animate-in fade-in slide-in-from-top-2 duration-500">
                <div>
                  <div className="flex justify-between text-[10px] uppercase mono text-violet-600 mb-2 font-bold">
                    <span>Pulse_Intensity</span>
                    <span className="text-cyan-400">{Math.round(state.teslaBridgeGain * 100)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" max="1" step="0.01" 
                    value={state.teslaBridgeGain}
                    onChange={(e) => setState(prev => ({ ...prev, teslaBridgeGain: parseFloat(e.target.value) }))}
                    className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>
                
                <div className="pt-2 border-t border-violet-900/20">
                  <span className="text-[9px] uppercase mono text-violet-500 block mb-3 font-bold">Bridge Dynamics</span>
                  <div className="space-y-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[8px] mono text-violet-400/60 uppercase">
                        <span>Mesh Handshake (Rate)</span>
                        <span>{state.teslaBridgeLfoRate.toFixed(2)} Hz</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.01" max="2.0" step="0.01" 
                        value={state.teslaBridgeLfoRate}
                        onChange={(e) => setState(prev => ({ ...prev, teslaBridgeLfoRate: parseFloat(e.target.value) }))}
                        className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-violet-500"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[8px] mono text-violet-400/60 uppercase">
                        <span>Sync Depth</span>
                        <span>{state.teslaBridgeLfoDepth.toFixed(2)} Hz</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" max="5.0" step="0.1" 
                        value={state.teslaBridgeLfoDepth}
                        onChange={(e) => setState(prev => ({ ...prev, teslaBridgeLfoDepth: parseFloat(e.target.value) }))}
                        className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-violet-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <ToggleOption 
            active={state.strobeActive} 
            onClick={() => togglePart('strobeActive')}
            icon={<Eye size={16} />}
            label="Syntropic Strobe"
            desc="40Hz Neural-Strobe Sync"
            primaryColor="text-cyan-300"
            highlightColor="bg-cyan-500/5 border-cyan-500/20"
          />
        </div>
      </div>
    </div>
  );
};

const ToggleOption: React.FC<{ 
    active: boolean, 
    onClick: () => void, 
    icon: React.ReactNode, 
    label: string, 
    desc: string,
    primaryColor?: string,
    highlightColor?: string,
    glowColor?: string
}> = ({ active, onClick, icon, label, desc, primaryColor, highlightColor, glowColor }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-4 p-3.5 rounded-xl border transition-all text-left w-full ${
      active 
      ? `${highlightColor || 'bg-cyan-500/10 border-cyan-500/30'} text-white` 
      : "bg-zinc-950/40 border-zinc-900 text-zinc-700 opacity-60 hover:opacity-100 hover:border-violet-900"
    }`}
  >
    <div className={active ? (primaryColor || "text-cyan-400") : "text-zinc-800"}>{icon}</div>
    <div className="flex flex-col">
      <span className={`text-[11px] font-bold uppercase tracking-widest ${active ? 'text-white' : 'text-zinc-600'}`}>{label}</span>
      <span className="text-[9px] mono opacity-40 uppercase tracking-tighter">{desc}</span>
    </div>
  </button>
);
