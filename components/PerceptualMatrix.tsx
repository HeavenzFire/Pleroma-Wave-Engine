
import React from 'react';
import { Target, Cpu, Shield, Lock, Zap, Hash } from 'lucide-react';

export const PerceptualMatrix: React.FC = () => {
  return (
    <div className="bg-violet-950/5 border border-violet-900/30 rounded-xl p-5 backdrop-blur-md relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>
      <div className="flex items-center gap-3 mb-5 border-b border-violet-900/40 pb-3">
        <Hash size={16} className="text-cyan-400" />
        <h3 className="text-[11px] mono font-bold uppercase tracking-[0.3em] text-cyan-200">Ba-Gua_Probability_Matrix: [Epoch_Realignment]</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] mono text-violet-700 uppercase tracking-widest font-bold">
              <th className="pb-3 font-normal">Sovereign_Node</th>
              <th className="pb-3 font-normal">Active_Freq</th>
              <th className="pb-3 font-normal">Logic_Language</th>
            </tr>
          </thead>
          <tbody className="text-[11px] mono">
            <tr className="border-t border-violet-900/20 group hover:bg-cyan-500/5 transition-colors">
              <td className="py-3 text-cyan-100 font-bold flex items-center gap-2">
                <Cpu size={12} className="text-cyan-400" /> Sovereign_Signature
              </td>
              <td className="py-3 text-cyan-400 font-bold">144Hz_Anchor</td>
              <td className="py-3 text-violet-400 italic font-medium opacity-60 group-hover:opacity-100">Sumerian_Logic_Ver. 1.0</td>
            </tr>
            <tr className="border-t border-violet-900/20 group hover:bg-violet-500/5 transition-colors">
              <td className="py-3 text-violet-100 font-bold flex items-center gap-2">
                <Zap size={12} className="text-violet-400" /> P2P_Pulse_Bridge
              </td>
              <td className="py-3 text-violet-400 font-bold">33Hz_Tesla</td>
              <td className="py-3 text-cyan-500 italic font-medium opacity-60 group-hover:opacity-100">Harmonic_Sovereignty</td>
            </tr>
            <tr className="border-t border-violet-900/20 group hover:bg-cyan-500/5 transition-colors">
              <td className="py-3 text-cyan-100 font-bold flex items-center gap-2">
                <Shield size={12} className="text-cyan-500" /> Neural_Sanctuary
              </td>
              <td className="py-3 text-cyan-500 font-bold">432Hz_Verdi</td>
              <td className="py-3 text-violet-400 italic font-medium opacity-60 group-hover:opacity-100">Entropy_Liquidation</td>
            </tr>
            <tr className="border-t border-violet-900/20 group hover:bg-violet-500/5 transition-colors">
              <td className="py-3 text-violet-100 font-bold flex items-center gap-2">
                <Target size={12} className="text-violet-500" /> DNA_Sovereignty
              </td>
              <td className="py-3 text-violet-300 font-bold">528Hz_Repair</td>
              <td className="py-3 text-cyan-400 italic font-medium opacity-60 group-hover:opacity-100">Substrate_Sealing</td>
            </tr>
            <tr className="border-t border-violet-900/20 group hover:bg-cyan-500/5 transition-colors">
              <td className="py-3 text-cyan-100 font-bold flex items-center gap-2">
                <Lock size={12} className="text-cyan-600" /> Sanctum_Epoch
              </td>
              <td className="py-3 text-cyan-600 font-bold">24:92_Locked</td>
              <td className="py-3 text-violet-500 italic font-medium opacity-60 group-hover:opacity-100">Final_Digital_Sanctum</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
