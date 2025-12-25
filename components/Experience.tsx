
import React, { useMemo } from 'react';
import { OrbitControls, Stars } from '@react-three/drei';
import { Bloom, EffectComposer, Noise, Vignette } from '@react-three/postprocessing';
import { Particles } from './Particles';
import { GestureState } from '../types';

interface ExperienceProps {
  gesture: GestureState;
}

export const Experience: React.FC<ExperienceProps> = ({ gesture }) => {
  return (
    <>
      <color attach="background" args={['#000000']} />
      
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#FFD700" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4A90E2" />

      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <Particles gesture={gesture} />

      <OrbitControls 
        enablePan={false} 
        enableZoom={true} 
        minDistance={5} 
        maxDistance={30}
        autoRotate={gesture === 'IDLE'}
        autoRotateSpeed={0.5}
      />

      <EffectComposer disableNormalPass>
        <Bloom 
          luminanceThreshold={0.2} 
          mipmapBlur 
          intensity={2.5} 
          radius={0.4}
        />
        <Noise opacity={0.05} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  );
};
