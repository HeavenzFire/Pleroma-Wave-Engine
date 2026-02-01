
import React, { useMemo } from 'react';

// Bryer-style visual salt-hash for deterministic resonance patterns
function bryerHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return hash >>> 0;
}

interface Props {
  baseFrequency: number;
  coherence: number; // 0.0 to 1.0
  noiseLevel?: number;
  size?: number;
}

export const HulseResonanceAnchor: React.FC<Props> = ({
  baseFrequency,
  coherence,
  noiseLevel = 0.15,
  size = 400
}) => {
  const visualState = useMemo(() => {
    const salt = bryerHash(`${baseFrequency}:${coherence.toFixed(4)}:${noiseLevel.toFixed(4)}`);
    const phase = (salt % 360) * (Math.PI / 180);
    const strokeWidth = 0.5 + coherence * 4.5;
    const opacity = 0.2 + coherence * 0.8;
    const jitter = coherence < 0.7 ? (0.7 - coherence) * 15 : 0;
    
    // Determine color state: Violet (Resonant) vs Red (Dissonant)
    let color = 'rgba(34, 211, 238, 0.8)'; // Cyan Default
    if (coherence > 0.9) color = 'rgba(168, 85, 247, 0.9)'; // Deep Violet
    if (coherence < 0.7) color = `rgba(239, 68, 68, ${0.4 + (0.7 - coherence)})`; // Red Dissonance
    
    return { phase, strokeWidth, opacity, jitter, color, salt };
  }, [baseFrequency, coherence, noiseLevel]);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Background Glow */}
      <div 
        className="absolute inset-0 rounded-full transition-all duration-1000 blur-[80px]"
        style={{ 
          background: `radial-gradient(circle, ${visualState.color} 0%, transparent 70%)`,
          opacity: visualState.opacity * 0.3,
          transform: `scale(${1 + visualState.jitter / 20})`
        }}
      />
      
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="relative z-10 transition-transform duration-500 ease-out"
        style={{ 
          transform: `rotate(${visualState.phase}rad) translate(${visualState.jitter}px, ${visualState.jitter}px)`,
          filter: visualState.jitter > 5 ? `url(#noise-jitter)` : 'none'
        }}
      >
        <defs>
          <filter id="noise-jitter">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed={visualState.salt % 100} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={visualState.jitter} />
          </filter>
          
          <radialGradient id="anchorGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={visualState.color} stopOpacity={visualState.opacity} />
            <stop offset="100%" stopColor={visualState.color} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Coherence Shield Rings */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke={visualState.color}
          strokeWidth={visualState.strokeWidth * 0.2}
          opacity={visualState.opacity * 0.2}
          strokeDasharray="10, 5"
        />
        
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke={visualState.color}
          strokeWidth={visualState.strokeWidth}
          opacity={visualState.opacity}
        />

        {/* 144Hz Lattice Nodes (8 nodes for Ba-Gua) */}
        {[...Array(8)].map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const r = 65 + (Math.sin(visualState.phase + i) * (5 + visualState.jitter / 2));
          const x = 100 + Math.cos(angle) * r;
          const y = 100 + Math.sin(angle) * r;
          
          return (
            <g key={i}>
              <line 
                x1="100" y1="100" x2={x} y2={y} 
                stroke={visualState.color} 
                strokeWidth={0.5} 
                opacity={visualState.opacity * 0.4} 
              />
              <circle
                cx={x} cy={y}
                r={2 + coherence * 4}
                fill={visualState.color}
                className={coherence > 0.9 ? 'animate-pulse' : ''}
              />
            </g>
          );
        })}

        {/* Central Sovereign Core */}
        <circle
          cx="100"
          cy="100"
          r={15 + coherence * 10}
          fill="url(#anchorGradient)"
          className="animate-pulse"
        />
      </svg>
      
      {/* UI Data Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
        <div className="mt-40 flex flex-col items-center gap-1">
          <span className={`text-[10px] mono font-bold uppercase tracking-[0.4em] ${visualState.jitter > 5 ? 'text-red-400' : 'text-cyan-400'}`}>
            {coherence > 0.9 ? 'STATUS: RESONANT' : coherence < 0.7 ? 'STATUS: DISSONANT' : 'STATUS: STABLE'}
          </span>
          <span className="text-[12px] mono font-bold text-violet-300">
            {Math.round(coherence * 100)}% COHERENCE
          </span>
        </div>
      </div>
    </div>
  );
};
