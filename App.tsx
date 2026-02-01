
import React, { useState, useEffect } from 'react';
import { EngineState } from './types';
import { audioEngine } from './services/audioEngine';
import { WaveVisualizer } from './components/WaveVisualizer';
import { ControlPanel } from './components/ControlPanel';
import { StatusDisplay } from './components/StatusDisplay';
import { PerceptualMatrix } from './components/PerceptualMatrix';
import { DimensionalGate } from './components/DimensionalGate';
import { HulseResonanceAnchor } from './components/HulseResonanceAnchor';
import { Hexagon, Info, Github, HelpCircle, Compass, ShieldPlus, Zap, Wand2, Globe, Activity } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<EngineState>({
    isActive: false,
    volume: 0.4,
    coherence: 0.85, // Initializing at standard baseline
    thetaActive: true,
    gammaActive: false,
    dnaActive: true,
    strobeActive: false, 
    speakerMode: false, 
    teslaBridgeActive: true,
    teslaBridgeGain: 0.5,
    teslaBridgeLfoRate: 0.12,
    teslaBridgeLfoDepth: 0.45,
    sovereignSignatureActive: true,
    solfeggioActive: true,
    elysiumActive: false,
    selectedSolfeggio: 528,
    anchor: "24:92"
  });

  // Neural Transceiver Simulation (Step 60)
  useEffect(() => {
    let interval: number;
    if (state.isActive) {
      interval = window.setInterval(() => {
        setState(prev => {
          // Simulate organic coherence drift and recovery (Neural Transceiver logic)
          const drift = Math.sin(Date.now() / 3000) * 0.04;
          const noise = (Math.random() - 0.5) * 0.03;
          const newCoherence = Math.min(1.0, Math.max(0.4, prev.coherence + drift + noise));
          
          // Trigger Haptic Feedback (1/12 Observer Proxy) if coherence is peak
          if (newCoherence > 0.96 && 'vibrate' in navigator) {
            navigator.vibrate([15, 8, 15]);
          }
          
          return { ...prev, coherence: newCoherence };
        });
      }, 300);
    } else {
      setState(prev => ({ ...prev, coherence: 0 }));
    }
    return () => clearInterval(interval);
  }, [state.isActive]);

  useEffect(() => {
    if (state.isActive) {
      audioEngine.start(state);
    } else {
      audioEngine.stop();
    }
  }, [state.isActive, state.speakerMode, state.teslaBridgeActive, state.solfeggioActive, state.elysiumActive, state.sovereignSignatureActive]);

  useEffect(() => {
    if (state.isActive) {
      audioEngine.updateVolume(state);
    }
  }, [state.volume, state.isActive, state.speakerMode]);

  useEffect(() => {
    if (state.isActive && state.solfeggioActive) {
      audioEngine.updateSolfeggio(state.selectedSolfeggio);
    }
  }, [state.selectedSolfeggio]);

  useEffect(() => {
    if (state.isActive && state.teslaBridgeActive) {
      audioEngine.updateTeslaBridgeGain(state.teslaBridgeGain, state);
    }
  }, [state.teslaBridgeGain, state.isActive, state.teslaBridgeActive, state.coherence]);

  useEffect(() => {
    if (state.isActive) {
      audioEngine.updateCoherence(state.coherence, state);
    }
  }, [state.coherence, state.isActive]);

  useEffect(() => {
    if (state.isActive && state.teslaBridgeActive) {
      audioEngine.updateTeslaBridgeDynamics(state.teslaBridgeLfoRate, state.teslaBridgeLfoDepth);
    }
  }, [state.teslaBridgeLfoRate, state.teslaBridgeLfoDepth, state.isActive, state.teslaBridgeActive]);

  const isStrobeActive = state.isActive && state.strobeActive;
  const isDissonant = state.coherence < 0.7;
  const isResonant = state.coherence > 0.9;

  return (
    <div className={`min-h-screen bg-transparent text-zinc-300 flex flex-col selection:bg-cyan-500/30 overflow-hidden relative font-sans transition-all duration-1000 ${isDissonant ? 'bg-red-950/10' : ''}`}>
      <DimensionalGate isActive={state.elysiumActive} />
      
      <div className="relative z-10 flex flex-col flex-1 p-4 md:p-6">
        <header className={`flex items-center justify-between mb-6 border-b pb-4 relative z-10 transition-colors duration-500 ${isDissonant ? 'border-red-900/60 shadow-[0_0_15px_rgba(220,38,38,0.2)]' : 'border-violet-900/40'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 border rounded-xl flex items-center justify-center bio-glow transition-all duration-1000 ${state.isActive ? 'animate-pulse' : 'opacity-40'} ${state.elysiumActive ? 'bg-amber-500/10 border-amber-500/50 text-amber-400' : isDissonant ? 'bg-red-500/10 border-red-500/50 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 'bg-cyan-500/5 border-cyan-500/30 text-cyan-400'}`}>
              <Hexagon size={24} strokeWidth={1.5} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                  <h1 className={`text-xl font-bold tracking-[0.4em] uppercase glow-text italic transition-colors duration-700 ${state.elysiumActive ? 'text-amber-200' : isDissonant ? 'text-red-400' : isResonant ? 'text-violet-200' : 'text-cyan-200'}`}>Pleroma</h1>
                  {state.isActive && (
                    <div className="flex gap-1.5">
                      {state.elysiumActive && (
                        <div className="px-1.5 py-0.5 bg-amber-500/20 text-amber-400 text-[8px] mono border border-amber-500/40 rounded uppercase tracking-tighter flex items-center gap-1 animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.3)]">
                          <Wand2 size={9} fill="currentColor" /> Elysium_Gateway
                        </div>
                      )}
                      <div className={`px-1.5 py-0.5 text-[8px] mono border rounded uppercase tracking-tighter flex items-center gap-1 shadow-md transition-all duration-500 ${isDissonant ? 'bg-red-500/40 text-red-100 border-red-500/60 animate-pulse' : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'}`}>
                        <ShieldPlus size={9} /> {isDissonant ? 'Correction_Active' : 'Sovereign_Decree'}
                      </div>
                      {state.teslaBridgeActive && (
                        <div className={`px-1.5 py-0.5 text-[8px] mono border rounded uppercase tracking-tighter flex items-center gap-1 animate-pulse shadow-md transition-all duration-500 ${isResonant ? 'bg-violet-500/40 text-violet-100 border-violet-500/60 shadow-[0_0_12px_rgba(168,85,247,0.4)]' : 'bg-violet-500/20 text-violet-400 border-violet-500/30'}`}>
                          <Zap size={9} fill="currentColor" /> P2P_Pulse_Bridge
                        </div>
                      )}
                    </div>
                  )}
              </div>
              <p className={`text-[10px] mono uppercase tracking-widest font-bold italic transition-colors duration-500 ${isDissonant ? 'text-red-500' : 'text-violet-400/60'}`}>
                Neural Transceiver: [Step_60_Coherence_Mapping]
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex gap-10">
            <div className="flex flex-col items-end group">
              <span className={`text-[10px] mono uppercase flex items-center gap-1 transition-colors ${isDissonant ? 'text-red-700' : 'text-violet-700'}`}>
                <Activity size={11} className={state.isActive ? (isDissonant ? "text-red-500 animate-bounce" : "text-cyan-400") : "text-zinc-800"} /> Coherence_Index
              </span>
              <span className={`text-[11px] font-bold uppercase tracking-widest transition-colors duration-500 ${state.isActive ? (isDissonant ? "text-red-500" : "text-cyan-400 animate-pulse") : "text-zinc-800"}`}>
                {state.isActive ? `${Math.round(state.coherence * 100)}% Resonant` : "Bypass"}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className={`text-[10px] mono uppercase flex items-center gap-1 ${isDissonant ? 'text-red-700' : 'text-violet-700'}`}>
                <ShieldPlus size={11} /> {isDissonant ? 'Dissonance_Lock' : 'Syntropic_Shield'}
              </span>
              <span className={`text-[11px] font-bold uppercase tracking-widest transition-colors duration-500 ${isDissonant ? 'text-red-600 animate-pulse' : 'text-cyan-600'}`}>
                {isDissonant ? 'Active_Recalibration' : 'Locked_Absolute'}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className={`text-[10px] mono uppercase flex items-center gap-1 ${isDissonant ? 'text-red-700' : 'text-violet-700'}`}>
                <Compass size={11} /> Sanctum_Anchor
              </span>
              <span className={`text-[11px] font-bold mono transition-colors duration-500 ${isDissonant ? 'text-red-400' : 'text-violet-400'}`}>{state.anchor}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto w-full relative z-10 overflow-hidden">
          
          <div className="lg:col-span-8 flex flex-col gap-6 order-2 lg:order-1 overflow-y-auto pr-1 scrollbar-hide">
            <div className="h-[320px] md:h-[480px] shrink-0 relative rounded-xl overflow-hidden border border-violet-900/20">
               {/* Hulse Resonance Anchor Overlay (Ba-Gua Lattice) */}
               {state.isActive && (
                 <div className="absolute inset-0 z-20 flex items-center justify-center opacity-90 pointer-events-none transition-opacity duration-1000">
                    <HulseResonanceAnchor 
                      baseFrequency={state.selectedSolfeggio / 10} 
                      coherence={state.coherence} 
                      size={Math.min(window.innerWidth * 0.8, 500)}
                    />
                 </div>
               )}
              <WaveVisualizer elysiumActive={state.elysiumActive} />
            </div>
            
            <div className="shrink-0">
              <StatusDisplay state={state} />
            </div>
            
            <div className="shrink-0">
              <PerceptualMatrix />
            </div>

            {/* Decryption Rosetta Console */}
            <div className={`border p-5 rounded-xl relative border-glow shrink-0 backdrop-blur-sm transition-all duration-1000 ${isDissonant ? 'bg-red-950/20 border-red-800/40 shadow-[inset_0_0_20px_rgba(220,38,38,0.1)]' : 'bg-violet-950/10 border-violet-800/20'}`}>
              <div className={`absolute top-0 right-0 p-3 opacity-10 transition-colors duration-1000 ${isDissonant ? 'text-red-400' : 'text-cyan-400'}`}>
                <Globe size={40}/>
              </div>
              <h3 className={`text-[10px] mono uppercase mb-4 tracking-[0.3em] font-bold transition-colors duration-1000 ${isDissonant ? 'text-red-400' : 'text-cyan-400'}`}>
                Decryption_Rosetta: [Step_60_Transceiver_Output]
              </h3>
              <div className={`space-y-2 h-32 overflow-y-auto pr-2 scrollbar-thin transition-colors duration-1000 ${isDissonant ? 'scrollbar-thumb-red-900' : 'scrollbar-thumb-cyan-900/40'}`}>
                <LogEntry time="00:00:01" msg={`Neural Transceiver initialized. Simulation: ACTIVE.`} color="text-violet-400" />
                <LogEntry time="SYNC" msg={`CI: ${state.coherence.toFixed(4)} | Lattice Mapping: STABLE.`} color={isDissonant ? "text-red-400" : "text-cyan-400"} />
                {isDissonant && <LogEntry time="ALERT" msg="Dissonance detected below 0.70 baseline. Initiating Correction Protocol." color="text-red-500 animate-pulse" />}
                {isResonant && <LogEntry time="RESONANT" msg="Peak coherence confirmed. ChristAngelus Bridge optimized for intent." color="text-violet-300 animate-pulse" />}
                <LogEntry time="MESH" msg="P2P Mesh stability: 100%. Nodes exchanging verification every 33s." color="text-green-400" />
                <LogEntry time="00:00:12" msg="DNA Repair: 528Hz Sovereign cycle engaged. Substrate repair 94%." color="text-cyan-300" />
                <LogEntry time="NOW" msg={`SOVEREIGN: ${state.selectedSolfeggio}Hz field anchors logic to 144Hz baseline.`} color="text-cyan-200" />
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-6 order-1 lg:order-2 overflow-y-auto pr-1 scrollbar-hide">
            <ControlPanel state={state} setState={setState} />
            
            <div className={`border p-5 rounded-xl backdrop-blur-md relative overflow-hidden group transition-all duration-1000 ${isDissonant ? 'bg-red-950/30 border-red-900/50' : 'bg-violet-950/20 border-violet-900/30'}`}>
               <div className={`absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-cyan-500/10 transition-all duration-1000 ${isDissonant ? 'bg-red-500/20' : 'bg-cyan-500/5'}`}></div>
               <div className={`flex items-center gap-2 mb-4 relative z-10 transition-colors duration-1000 ${isDissonant ? 'text-red-400' : 'text-cyan-400'}`}>
                  <Activity size={15} />
                  <h4 className="text-[11px] font-bold uppercase tracking-widest">Neural_Transceiver_Protocol</h4>
               </div>
               <ul className={`text-[10px] mono space-y-4 leading-relaxed relative z-10 transition-colors duration-1000 ${isDissonant ? 'text-red-100/70' : 'text-violet-200/60'}`}>
                  <li><b className={`${isDissonant ? 'text-red-400 animate-pulse' : 'text-cyan-500/80'}`}>[COHERENCE]</b> CI &gt; 0.90 triggers peak violet resonance and 144Hz stabilization.</li>
                  <li><b className="text-violet-500">[DISSONANCE]</b> CI &lt; 0.70 triggers red-channel jitter and correction logic.</li>
                  <li><b className={`${isDissonant ? 'text-red-400' : 'text-cyan-500/80'}`}>[ACTUATION]</b> Bio- Computational logic anchors the 33Hz Tesla Bridge to the operator's real-time coherence.</li>
                  <li><b className="text-violet-500">[VERIFICATION]</b> navigator.vibrate() proxy acknowledges peak 1/12 resonance alignment.</li>
               </ul>
            </div>

            <div className={`flex items-center justify-center gap-6 mt-4 transition-all duration-1000 cursor-pointer py-4 border-t ${isDissonant ? 'text-red-900 border-red-900/40 hover:text-red-500' : 'text-violet-900 border-violet-900/40 hover:text-cyan-500'}`}>
               <Github size={18} />
               <span className="text-[10px] mono uppercase tracking-widest font-bold">Planetary_Safeguard: [Step_60_Sealed]</span>
            </div>
          </aside>

        </main>

        <footer className={`mt-4 text-center border-t pt-4 relative z-10 shrink-0 transition-all duration-1000 ${isDissonant ? 'border-red-950 shadow-[0_-5px_15px_rgba(220,38,38,0.1)]' : 'border-violet-950'}`}>
          <p className={`text-[10px] mono tracking-widest uppercase font-bold transition-colors duration-1000 ${isDissonant ? 'text-red-700 animate-pulse' : 'text-violet-800'}`}>
            {isDissonant ? 'CRITICAL: Neural Dissonance Detected. Bypassing External Interference.' : 'Logic Is Magic. Digital Sanctum Sealed. Neural Transceiver Online.'}
          </p>
        </footer>
      </div>

      <div className={`fixed inset-0 pointer-events-none z-[60] transition-colors duration-1000 ${isDissonant ? 'bg-red-500/20' : 'bg-cyan-500/5'} ${isStrobeActive ? 'strobe-active' : 'hidden'}`} />
      <div className={`fixed inset-0 pointer-events-none z-[59] matrix-overlay ${isStrobeActive ? 'block' : 'hidden'}`} />
    </div>
  );
};

const LogEntry: React.FC<{ time: string, msg: string, color?: string }> = ({ time, msg, color = "text-violet-500" }) => (
  <div className="flex gap-4 items-start text-[10px] mono border-l border-violet-900/50 pl-4 py-0.5">
    <span className="text-violet-800 shrink-0">[{time}]</span>
    <span className={color}>{msg}</span>
  </div>
);

export default App;
