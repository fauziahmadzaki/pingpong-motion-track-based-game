import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import { useGameStore } from '../../store/useGameStore';

export const Ball = () => {
  const rigidBodyRef = useRef<RapierRigidBody>(null);
  const ballResetTrigger = useGameStore((state) => state.ballResetTrigger);
  const gameStatus = useGameStore((state) => state.gameStatus);

  // Reset ball position and add initial velocity
  useEffect(() => {
    if (rigidBodyRef.current && gameStatus === 'playing') {
      rigidBodyRef.current.setTranslation({ x: 0, y: 1, z: 0 }, true);
      // Kurangi kecepatan awal bola
      rigidBodyRef.current.setLinvel({ x: (Math.random() - 0.5) * 6, y: 0, z: (Math.random() > 0.5 ? 10 : -10) }, true);
      rigidBodyRef.current.setAngvel({ x: 0, y: 0, z: 0 }, true);
    }
  }, [ballResetTrigger, gameStatus]);

  // Keep ball at y=1 and limit speed
  useFrame(() => {
    if (rigidBodyRef.current && gameStatus === 'playing') {
      // Lock Y axis manually
      const pos = rigidBodyRef.current.translation();
      if (Math.abs(pos.y - 1) > 0.05) {
        rigidBodyRef.current.setTranslation({ x: pos.x, y: 1, z: pos.z }, true);
      }
      // Always zero out Y velocity
      const vel = rigidBodyRef.current.linvel();
      if (vel.y !== 0) {
        rigidBodyRef.current.setLinvel({ x: vel.x, y: 0, z: vel.z }, true);
      }

      const speed = Math.sqrt(vel.x * vel.x + vel.z * vel.z);
      
      if (speed < 0.5) {
        // Kick if completely stuck
        rigidBodyRef.current.setLinvel({ 
          x: (Math.random() > 0.5 ? 1 : -1) * 5, 
          y: 0, 
          z: (Math.random() > 0.5 ? 1 : -1) * 8 
        }, true);
      } else if (speed > 30) {
        // Max speed
        rigidBodyRef.current.setLinvel({ x: (vel.x / speed) * 30, y: 0, z: (vel.z / speed) * 30 }, true);
      } else if (speed < 15) {
        // Min speed boost
        rigidBodyRef.current.setLinvel({ x: (vel.x / speed) * 15, y: 0, z: (vel.z / speed) * 15 }, true);
      }
    }
  });

  if (gameStatus !== 'playing') return null;

  return (
    <RigidBody 
      ref={rigidBodyRef} 
      colliders="ball" 
      restitution={1.1}
      friction={0} 
      linearDamping={0} 
      angularDamping={0}
      mass={1}
      ccd={true}
    >
      <mesh castShadow position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} toneMapped={false} />
      </mesh>
    </RigidBody>
  );
};
