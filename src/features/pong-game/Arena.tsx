import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { useGameStore } from '../../store/useGameStore';
import * as THREE from 'three';

const WALL_MATERIAL = new THREE.MeshStandardMaterial({
  color: '#2a2a3a',
  emissive: '#111122',
  roughness: 0.2,
  metalness: 0.8,
});

export const Arena = () => {
  const { incrementScorePlayer, incrementScoreAI, resetBall } = useGameStore();

  const handleGoalPlayer = () => {
    incrementScorePlayer();
    resetBall();
  };

  const handleGoalAI = () => {
    incrementScoreAI();
    resetBall();
  };

  return (
    <group>
      {/* Floor */}
      <mesh receiveShadow position={[0, -0.5, 0]}>
        <boxGeometry args={[20, 1, 30]} />
        <meshStandardMaterial color="#0a0a1a" roughness={0.8} />
      </mesh>

      {/* Left Wall */}
      <RigidBody type="fixed" restitution={1} friction={0}>
        <mesh receiveShadow position={[-10, 0.5, 0]}>
          <boxGeometry args={[1, 2, 30]} />
          <primitive object={WALL_MATERIAL} />
        </mesh>
      </RigidBody>

      {/* Right Wall */}
      <RigidBody type="fixed" restitution={1} friction={0}>
        <mesh receiveShadow position={[10, 0.5, 0]}>
          <boxGeometry args={[1, 2, 30]} />
          <primitive object={WALL_MATERIAL} />
        </mesh>
      </RigidBody>

      {/* AI Goal Area (Top) */}
      <CuboidCollider 
        args={[10, 2, 2]} 
        position={[0, 1, -16]} 
        sensor 
        onIntersectionEnter={handleGoalPlayer}
      />

      {/* Player Goal Area (Bottom) */}
      <CuboidCollider 
        args={[10, 2, 2]} 
        position={[0, 1, 16]} 
        sensor 
        onIntersectionEnter={handleGoalAI}
      />
      
      {/* OOB Fallback: if ball somehow escapes completely out of bounds, reset it */}
      <CuboidCollider 
        args={[30, 10, 30]} 
        position={[0, 1, 0]} 
        sensor 
        onIntersectionExit={() => resetBall()}
      />
    </group>
  );
};
