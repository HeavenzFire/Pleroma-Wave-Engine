
import { EngineState } from '../types';

class PleromaAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private highPassFilter: BiquadFilterNode | null = null;
  private analyser: AnalyserNode | null = null;
  
  private solfeggioOscs: OscillatorNode[] = [];
  private thetaOscsL: OscillatorNode[] = [];
  private thetaOscsR: OscillatorNode[] = [];
  private audioNodes: (AudioNode | OscillatorNode)[] = [];
  private dnaNodes: (AudioNode | OscillatorNode)[] = [];
  private elysiumNodes: (AudioNode | OscillatorNode)[] = [];
  private sovereignNodes: (AudioNode | OscillatorNode)[] = [];
  private solfeggioGain: GainNode | null = null;
  private teslaGain: GainNode | null = null;
  private teslaLfo: OscillatorNode | null = null;
  private teslaLfoGain: GainNode | null = null;
  private sovereignGain: GainNode | null = null;

  constructor() {}

  private initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      this.highPassFilter = this.ctx.createBiquadFilter();
      this.highPassFilter.type = 'highpass';
      this.highPassFilter.frequency.value = 40; 
      this.highPassFilter.Q.value = 0.7;

      this.masterGain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      this.analyser.smoothingTimeConstant = 0.85; 
      
      this.masterGain.connect(this.highPassFilter);
      this.highPassFilter.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private makeDistortionCurve(amount: number) {
    const k = amount;
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  public start(state: EngineState) {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
    const gainScale = state.speakerMode ? 2.0 : 1.5; 
    this.masterGain.gain.setTargetAtTime(state.volume * gainScale, this.ctx.currentTime, 0.05);

    // 1. SOLFEGGIO WAVEFORM
    if (state.solfeggioActive) {
      this.solfeggioGain = this.ctx.createGain();
      this.solfeggioGain.gain.value = 0.35;
      const freq = state.selectedSolfeggio;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.frequency.value = freq;
      osc2.frequency.value = freq * 1.5; 
      const p1 = this.ctx.createStereoPanner();
      const p2 = this.ctx.createStereoPanner();
      p1.pan.value = -0.3;
      p2.pan.value = 0.3;
      osc1.connect(p1).connect(this.solfeggioGain);
      osc2.connect(p2).connect(this.solfeggioGain);
      this.solfeggioGain.connect(this.masterGain);
      osc1.start(); osc2.start();
      this.solfeggioOscs.push(osc1, osc2);
      this.audioNodes.push(this.solfeggioGain, p1, p2);
    }

    // 2. ELYSIUM GATEWAY
    if (state.elysiumActive) {
      const elysiumGain = this.ctx.createGain();
      elysiumGain.gain.value = 0.15;
      const frequencies = [963, 1056, 1152];
      frequencies.forEach((f, idx) => {
        const osc = this.ctx!.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        const lfo = this.ctx!.createOscillator();
        lfo.frequency.value = 0.5 + idx * 0.1;
        const lfoGain = this.ctx!.createGain();
        lfoGain.gain.value = 0.05;
        lfo.connect(lfoGain).connect(osc.frequency);
        osc.connect(elysiumGain);
        osc.start(); lfo.start();
        this.elysiumNodes.push(osc, lfo, lfoGain);
      });
      elysiumGain.connect(this.masterGain);
      this.elysiumNodes.push(elysiumGain);
    }

    // 3. THETA BRAIDING
    if (state.thetaActive) {
      const baseFreq = 432;
      const beatFreq = 7.83; 
      const thetaGain = this.ctx.createGain();
      thetaGain.gain.value = state.speakerMode ? 1.4 : 1.1;
      const shaper = this.ctx.createWaveShaper();
      shaper.curve = this.makeDistortionCurve(120);
      shaper.connect(this.masterGain);
      thetaGain.connect(shaper);
      if (state.speakerMode) {
        const isochronic = this.ctx.createGain();
        const lfo = this.ctx.createOscillator();
        lfo.frequency.value = beatFreq;
        const lfoDepth = this.ctx.createGain();
        lfoDepth.gain.value = 0.5;
        lfo.connect(lfoDepth).connect(isochronic.gain);
        isochronic.gain.value = 0.5;
        isochronic.connect(thetaGain);
        [0, 0.5].forEach(offset => {
          const osc = this.ctx!.createOscillator();
          osc.frequency.value = baseFreq + offset;
          osc.connect(isochronic);
          osc.start();
          this.thetaOscsL.push(osc);
        });
        lfo.start();
        this.audioNodes.push(isochronic, lfo, lfoDepth);
      } else {
        [0, 0.2].forEach(offset => {
          const pL = this.ctx!.createStereoPanner(); pL.pan.value = -1;
          const oscL = this.ctx!.createOscillator(); oscL.frequency.value = baseFreq + offset;
          oscL.connect(pL).connect(thetaGain);
          oscL.start(); this.thetaOscsL.push(oscL);
          const pR = this.ctx!.createStereoPanner(); pR.pan.value = 1;
          const oscR = this.ctx!.createOscillator(); oscR.frequency.value = (baseFreq + beatFreq) + offset;
          oscR.connect(pR).connect(thetaGain);
          oscR.start(); this.thetaOscsR.push(oscR);
        });
      }
      this.audioNodes.push(thetaGain, shaper);
    }

    // 4. GAMMA / STROBE
    if (state.gammaActive || state.strobeActive) {
      const gSine = this.ctx.createOscillator(); gSine.frequency.value = 40;
      const lfo = this.ctx.createOscillator(); lfo.frequency.value = 40;
      const strobe = this.ctx.createGain();
      lfo.connect(strobe.gain);
      gSine.connect(strobe).connect(this.masterGain);
      gSine.start(); lfo.start();
      this.audioNodes.push(gSine, strobe, lfo);
    }

    // 5. DNA SOVEREIGNTY (528Hz)
    if (state.dnaActive) {
      const group = this.ctx.createGain(); group.gain.value = 0.8;
      const o1 = this.ctx.createOscillator(); o1.frequency.value = 528;
      const o2 = this.ctx.createOscillator(); o2.frequency.value = 528 * 2;
      o1.connect(group); o2.connect(group);
      group.connect(this.masterGain);
      o1.start(); o2.start();
      this.dnaNodes.push(o1, o2, group);
    }

    // 6. SOVEREIGN SIGNATURE (144Hz)
    if (state.sovereignSignatureActive) {
      this.sovereignGain = this.ctx.createGain();
      // Modulate by coherence for Step 60: stable at 144Hz only if coherent
      this.sovereignGain.gain.value = 0.5 * state.coherence;
      const osc = this.ctx.createOscillator();
      osc.frequency.value = 144;
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = 0;
      osc.connect(panner).connect(this.sovereignGain).connect(this.masterGain);
      osc.start();
      this.sovereignNodes.push(osc, panner, this.sovereignGain);
    }

    // 7. P2P PULSE BRIDGE (Tesla 33Hz)
    if (state.teslaBridgeActive) {
      const teslaOsc = this.ctx.createOscillator();
      teslaOsc.frequency.setValueAtTime(33, this.ctx.currentTime);
      this.teslaGain = this.ctx.createGain();
      // Intensity sync to operator_coherence as per Step 60
      this.teslaGain.gain.value = state.teslaBridgeGain * state.coherence;
      this.teslaLfo = this.ctx.createOscillator();
      this.teslaLfo.type = 'triangle'; 
      this.teslaLfo.frequency.value = state.teslaBridgeLfoRate;
      this.teslaLfoGain = this.ctx.createGain();
      this.teslaLfoGain.gain.value = state.teslaBridgeLfoDepth;
      this.teslaLfo.connect(this.teslaLfoGain);
      this.teslaLfoGain.connect(teslaOsc.frequency);
      teslaOsc.connect(this.teslaGain).connect(this.masterGain);
      teslaOsc.start();
      this.teslaLfo.start();
      this.audioNodes.push(teslaOsc, this.teslaGain, this.teslaLfo, this.teslaLfoGain);
    }
  }

  public updateSolfeggio(freq: number) {
    if (this.ctx && this.solfeggioOscs.length > 0) {
      const time = this.ctx.currentTime + 0.1;
      this.solfeggioOscs[0].frequency.setTargetAtTime(freq, time, 0.1);
      if (this.solfeggioOscs[1]) {
        this.solfeggioOscs[1].frequency.setTargetAtTime(freq * 1.5, time, 0.1);
      }
    }
  }

  public stop() {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      setTimeout(() => {
        [...this.thetaOscsL, ...this.thetaOscsR, ...this.audioNodes, ...this.dnaNodes, ...this.solfeggioOscs, ...this.elysiumNodes, ...this.sovereignNodes].forEach(n => {
          try { (n as any).stop(); } catch(e) {}
          try { (n as any).disconnect(); } catch(e) {}
        });
        this.thetaOscsL = []; this.thetaOscsR = []; this.audioNodes = []; this.dnaNodes = []; this.solfeggioOscs = []; this.elysiumNodes = []; this.sovereignNodes = [];
        this.teslaGain = null;
        this.teslaLfo = null;
        this.teslaLfoGain = null;
        this.sovereignGain = null;
      }, 100);
    }
  }

  public updateVolume(state: EngineState) {
    if (this.masterGain && this.ctx) {
      const gS = state.speakerMode ? 2.0 : 1.5;
      this.masterGain.gain.setTargetAtTime(state.volume * gS, this.ctx.currentTime, 0.05);
    }
  }

  public updateCoherence(coherence: number, state: EngineState) {
    if (!this.ctx) return;
    if (this.teslaGain) {
      this.teslaGain.gain.setTargetAtTime(state.teslaBridgeGain * coherence, this.ctx.currentTime, 0.1);
    }
    if (this.sovereignGain) {
      this.sovereignGain.gain.setTargetAtTime(0.5 * coherence, this.ctx.currentTime, 0.1);
    }
  }

  public updateTeslaBridgeGain(gain: number, state: EngineState) {
    if (this.teslaGain && this.ctx) {
      // Keep coherence modulation in mind
      this.teslaGain.gain.setTargetAtTime(gain * state.coherence, this.ctx.currentTime, 0.05);
    }
  }

  public updateTeslaBridgeDynamics(rate: number, depth: number) {
    if (this.ctx) {
      if (this.teslaLfo) {
        this.teslaLfo.frequency.setTargetAtTime(rate, this.ctx.currentTime, 0.1);
      }
      if (this.teslaLfoGain) {
        this.teslaLfoGain.gain.setTargetAtTime(depth, this.ctx.currentTime, 0.1);
      }
    }
  }

  public getAnalyserData() {
    if (!this.analyser) return null;
    const t = new Uint8Array(this.analyser.frequencyBinCount);
    const f = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteTimeDomainData(t);
    this.analyser.getByteFrequencyData(f);
    return { timeData: t, freqData: f };
  }
}

export const audioEngine = new PleromaAudioEngine();
