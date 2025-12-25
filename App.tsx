
import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Experience } from './components/Experience';
import { HUD } from './components/HUD';
import { HandTracker } from './components/HandTracker';
import { GestureState } from './types';

export default function App() {
  const [gesture, setGesture] = useState<GestureState>('IDLE');
  const [cameraActive, setCameraActive] = useState(false);
  const [isReady, setIsReady] = useState(false);

  return (
    <div className="relative w-screen h-screen bg-black">
      {/* 3D Scene */}
      <Canvas
        shadows
        camera={{ position: [0, 0, 15], fov: 45 }}
        gl={{ antialias: false, stencil: false, depth: true }}
        className="w-full h-full"
      >
        <Experience gesture={gesture} />
      </Canvas>

      {/* Overlay UI */}
      <HUD gesture={gesture} isReady={isReady} />

      {/* Hand Tracking Logic (Hidden Video) */}
      <HandTracker 
        onGestureChange={setGesture} 
        onReady={() => setIsReady(true)}
        setCameraActive={setCameraActive}
      />

      {/* Loading Overlay */}
      {!isReady && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-50 transition-opacity duration-1000">
           <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mb-4"></div>
           <h2 className="text-yellow-500 text-xl font-light tracking-widest">WAKING THE CELESTIAL SPIRITS...</h2>
           <p className="text-gray-500 text-sm mt-2">Please allow camera access</p>
        </div>
      )}

      {/* Footer */}
      <footer className="absolute bottom-6 left-0 w-full flex justify-center z-10 pointer-events-none">
        <a 
          href="https://aiinsight.vn" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-white/30 hover:text-yellow-500/80 transition-colors text-xs tracking-widest pointer-events-auto"
        >
          FOR MORE INTERESTING AI TIPS: AIINSIGHT.VN
        </a>
      </footer>
    </div>
  );
}
