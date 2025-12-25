
export type GestureState = 'IDLE' | 'OPEN_PALM' | 'FIST';

export interface ParticleData {
  position: [number, number, number];
  target: [number, number, number];
  velocity: [number, number, number];
  color: [number, number, number];
  isSparkling: boolean;
  scale: number;
}
