
export interface EngineState {
  isActive: boolean;
  volume: number;
  coherence: number;
  thetaActive: boolean;
  gammaActive: boolean;
  dnaActive: boolean;
  strobeActive: boolean;
  speakerMode: boolean;
  teslaBridgeActive: boolean;
  teslaBridgeGain: number;
  teslaBridgeLfoRate: number;
  teslaBridgeLfoDepth: number;
  sovereignSignatureActive: boolean; // New 144Hz anchor
  solfeggioActive: boolean;
  elysiumActive: boolean;
  selectedSolfeggio: number;
  anchor: string;
}

export interface FrequencyData {
  timeData: Uint8Array;
  freqData: Uint8Array;
}
