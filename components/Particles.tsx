
import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GestureState } from '../types';

const PARTICLE_COUNT = 15000;
const tempObject = new THREE.Object3D();
const tempColor = new THREE.Color();

interface ParticlesProps {
  gesture: GestureState;
}

export const Particles: React.FC<ParticlesProps> = ({ gesture }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const colorArray = useMemo(() => new Float32Array(PARTICLE_COUNT * 3), []);

  // Pre-calculate positions for Nebula and Tree
  const particles = useMemo(() => {
    const data = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Common randoms
      const random1 = Math.random();
      const random2 = Math.random();
      const random3 = Math.random();

      // Tree target logic (Spiral Cone)
      const height = random1 * 10 - 5; // -5 to 5
      const angle = height * 3.5 + random2 * 0.5;
      const radius = (5 - height) * 0.45;
      const tx = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.2;
      const ty = height + 1;
      const tz = Math.sin(angle) * radius + (Math.random() - 0.5) * 0.2;

      // Nebula target logic (Explosion)
      const nx = (Math.random() - 0.5) * 25;
      const ny = (Math.random() - 0.5) * 25;
      const nz = (Math.random() - 0.5) * 25;

      // Initial state
      data.push({
        pos: new THREE.Vector3(nx, ny, nz),
        treePos: new THREE.Vector3(tx, ty, tz),
        nebulaPos: new THREE.Vector3(nx, ny, nz),
        idlePos: new THREE.Vector3(
           (Math.random() - 0.5) * 15,
           (Math.random() - 0.5) * 15,
           (Math.random() - 0.5) * 15
        ),
        speed: 0.02 + Math.random() * 0.05,
        phase: Math.random() * Math.PI * 2,
        isStar: Math.random() > 0.98, // 2% sparkle
        colorBase: new THREE.Color().setHSL(0.1 + Math.random() * 0.1, 0.8, 0.5) // Golden palette
      });
    }
    return data;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;

    const t = state.clock.getElapsedTime();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = particles[i];
      let target;

      if (gesture === 'FIST') {
        target = p.treePos;
      } else if (gesture === 'OPEN_PALM') {
        target = p.nebulaPos;
      } else {
        // Floating idle
        const wave = Math.sin(t * 0.5 + p.phase) * 0.5;
        target = p.idlePos.clone().add(new THREE.Vector3(wave, wave, wave));
      }

      // Smooth interpolation
      p.pos.lerp(target, p.speed);

      // Animation & Scale
      tempObject.position.set(p.pos.x, p.pos.y, p.pos.z);
      
      // Sparkle logic: intensity pulse for 2%
      let scale = 0.04;
      let finalColor = p.colorBase.clone();

      if (p.isStar) {
        const pulse = Math.sin(t * 10 + p.phase) * 0.5 + 0.5;
        scale = 0.04 + pulse * 0.08;
        // HDR-like burst
        if (pulse > 0.8) {
           finalColor.multiplyScalar(5); // Bright white-gold burst
        }
      } else {
        // Normal breathing
        const pulse = Math.sin(t * 2 + p.phase) * 0.2 + 0.8;
        scale = 0.03 * pulse;
      }

      tempObject.scale.setScalar(scale);
      tempObject.updateMatrix();
      meshRef.current.setMatrixAt(i, tempObject.matrix);

      // Update Color (using the color instance mesh)
      meshRef.current.setColorAt(i, finalColor);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <sphereGeometry args={[0.5, 8, 8]} />
      <meshStandardMaterial emissive="#FFD700" emissiveIntensity={2} toneMapped={false} />
    </instancedMesh>
  );
};
