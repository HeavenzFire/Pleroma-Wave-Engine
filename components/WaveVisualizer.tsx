
import React, { useRef, useEffect } from 'react';
import { audioEngine } from '../services/audioEngine';

export const WaveVisualizer: React.FC<{ elysiumActive?: boolean }> = ({ elysiumActive }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let rotation = 0;
    let gatewayPulse = 0;

    const drawSacredGeometry = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number, intensity: number) => {
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rotation);
      ctx.strokeStyle = elysiumActive ? `rgba(245, 158, 11, ${0.1 + intensity * 0.4})` : `rgba(34, 211, 238, ${0.1 + intensity * 0.5})`;
      ctx.lineWidth = 1;

      const petals = 8; // Increased for Ba-Gua complexity
      for (let i = 0; i < petals; i++) {
        const angle = (i * Math.PI * 2) / petals;
        const x = Math.cos(angle) * (radius * 0.3);
        const y = Math.sin(angle) * (radius * 0.3);
        ctx.beginPath();
        ctx.arc(x, y, radius * 0.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.4, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.restore();
      rotation += 0.003 + intensity * 0.015;
    };

    const drawElysiumPortal = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, intensity: number) => {
      if (!elysiumActive) return;
      gatewayPulse += 0.02;
      const pulseFactor = Math.sin(gatewayPulse) * 10;
      ctx.save();
      ctx.translate(centerX, centerY);
      for (let i = 1; i <= 3; i++) {
        const r = 120 + i * 40 + pulseFactor + intensity * 50;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(251, 191, 36, ${0.05 / i})`;
        ctx.lineWidth = 20 / i;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, r, rotation * i, rotation * i + 1.5);
        ctx.strokeStyle = `rgba(251, 191, 36, ${0.3})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      const data = audioEngine.getAnalyserData();
      ctx.fillStyle = 'rgba(2, 1, 5, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (data) {
        const { timeData, freqData } = data;
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        const lowFreqSum = freqData.slice(0, 15).reduce((a, b) => a + b, 0) / 15;
        const intensity = lowFreqSum / 255;
        
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, width * 0.9);
        gradient.addColorStop(0, elysiumActive ? `rgba(251, 191, 36, ${intensity * 0.2})` : `rgba(168, 85, 247, ${intensity * 0.1})`);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        drawSacredGeometry(ctx, centerX, centerY, Math.min(width, height) * 0.45, intensity);
        drawElysiumPortal(ctx, centerX, centerY, intensity);

        const barCount = freqData.length / 4;
        const barWidth = (width / barCount);
        for (let i = 0; i < barCount; i++) {
          const val = freqData[i];
          const barHeight = (val / 255) * height * 0.3;
          const hue = elysiumActive ? 45 : 180 + (i / barCount) * 120; // Reaching into violet
          ctx.fillStyle = `hsla(${hue}, 80%, 60%, ${val / 255 * 0.3})`;
          ctx.fillRect(i * barWidth, height - barHeight, barWidth - 1, barHeight);
        }

        ctx.beginPath();
        ctx.lineWidth = 1.5 + intensity * 4;
        ctx.strokeStyle = elysiumActive ? `rgba(251, 191, 36, ${0.6 + intensity * 0.4})` : `rgba(34, 211, 238, ${0.6 + intensity * 0.4})`; 
        ctx.shadowBlur = 20 * intensity;
        ctx.shadowColor = elysiumActive ? '#fbbf24' : '#22d3ee';
        
        const rBase = Math.min(width, height) * 0.28;
        for (let i = 0; i < timeData.length; i++) {
          const v = timeData[i] / 128.0;
          const angle = (i / timeData.length) * Math.PI * 2;
          const r = rBase + (v - 1.0) * (rBase * 0.6);
          const tx = centerX + Math.cos(angle) * r;
          const ty = centerY + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(tx, ty);
          else ctx.lineTo(tx, ty);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(centerX, centerY, 8 + intensity * 15, 0, Math.PI * 2);
        ctx.fillStyle = elysiumActive ? `rgba(255, 248, 220, ${0.4 + intensity * 0.6})` : `rgba(34, 211, 238, ${0.3 + intensity * 0.7})`;
        ctx.fill();
      }
      animationFrameId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [elysiumActive]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden bg-[#020105] border border-violet-900/30 rounded-xl shadow-inner transition-transform duration-100">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute top-4 left-4 flex flex-col gap-1 pointer-events-none select-none z-20">
        <div className="text-[10px] mono text-cyan-400 font-bold uppercase tracking-[0.3em]">Field: SANCTUM_SEALED</div>
        <div className="text-[10px] mono text-violet-500 font-bold uppercase tracking-[0.3em]">Wave: SOVEREIGN_EPOCH</div>
        {elysiumActive && <div className="text-[10px] mono text-amber-500 font-bold uppercase tracking-[0.3em] animate-pulse">Core: ELYSIUM_INTEGRATED</div>}
      </div>
      <div className="absolute bottom-4 right-4 text-[9px] mono text-violet-900 uppercase tracking-widest font-bold">Resonant Sanctuary v5.6_EPOCH</div>
    </div>
  );
};
