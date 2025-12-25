
import React from 'react';
import { GestureState } from '../types';

interface HUDProps {
  gesture: GestureState;
  isReady: boolean;
}

export const HUD: React.FC<HUDProps> = ({ gesture, isReady }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${isReady ? 'opacity-100' : 'opacity-0'}`}>
      {/* Top Title */}
      <div className="absolute top-12 left-0 w-full flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-black tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 via-yellow-500 to-yellow-800 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]">
          MERRY CHRISTMAS
        </h1>
        <p className="text-yellow-600/60 text-xs tracking-[0.5em] mt-2 uppercase font-light">
          Celestial Glow Experience
        </p>
      </div>

      {/* Gesture Instruction */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 hidden md:flex flex-col gap-8">
        <div className={`flex flex-col items-end transition-all duration-300 ${gesture === 'OPEN_PALM' ? 'scale-110 opacity-100' : 'opacity-40'}`}>
           <span className="text-yellow-500 text-xs tracking-widest mb-1">NEBULA EXPLOSION</span>
           <div className="w-12 h-12 border border-yellow-500/30 flex items-center justify-center rounded-sm">
             <span className="text-xl">🖐️</span>
           </div>
           <span className="text-[10px] text-gray-500 mt-1">OPEN PALM</span>
        </div>

        <div className={`flex flex-col items-end transition-all duration-300 ${gesture === 'FIST' ? 'scale-110 opacity-100' : 'opacity-40'}`}>
           <span className="text-yellow-500 text-xs tracking-widest mb-1">CELESTIAL TREE</span>
           <div className="w-12 h-12 border border-yellow-500/30 flex items-center justify-center rounded-sm">
             <span className="text-xl">✊</span>
           </div>
           <span className="text-[10px] text-gray-500 mt-1">CLENCHED FIST</span>
        </div>
      </div>

      {/* Center Prompt (Mobile/Initial) */}
      {gesture === 'IDLE' && (
        <div className="absolute bottom-32 left-0 w-full flex justify-center animate-pulse">
           <p className="text-white/40 text-sm tracking-[0.2em] uppercase font-thin italic">
             Raise your hand to the stars...
           </p>
        </div>
      )}

      {/* Active State Indicator */}
      <div className="absolute top-6 left-6 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-[10px] text-white/50 tracking-tighter uppercase">Hand Tracking Active</span>
      </div>
    </div>
  );
};
