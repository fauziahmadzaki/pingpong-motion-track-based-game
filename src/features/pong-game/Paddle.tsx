import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import { leapState } from '../leap-motion/useLeapMotion';
import * as THREE from 'three';

const PADDLE_WIDTH = 6;
const PADDLE_DEPTH = 1;

export const PlayerPaddle = () => {
  const rigidBodyRef = useRef<RapierRigidBody>(null);

  useFrame(() => {
    if (rigidBodyRef.current) {
      let targetX = 0;
      let targetZ = 13; // Player paddle z-position

      const frame = leapState.latestFrame;
      if (frame && frame.hands_count > 0) {
        // Find the right hand, or default to the first hand
        const hand = frame.hands.find((h: any) => h.type === 'right') || frame.hands[0];
        
        // Map Leap coordinates (x: -300 to 300) to Game coordinates (x: -9 to 9)
        targetX = THREE.MathUtils.clamp((hand.palm.position.x / 300) * 10, -9 + PADDLE_WIDTH / 2, 9 - PADDLE_WIDTH / 2);
        
        // Optional: Map Leap z to game z for forward/backward movement
        // targetZ = 13 + THREE.MathUtils.clamp((hand.palm.position.z / 100) * 2, -2, 2);
      } else {
        // If no hand, drift to center? Or stay. We'll just stay at the last position or center.
        const currentPos = rigidBodyRef.current.translation();
        targetX = THREE.MathUtils.lerp(currentPos.x, 0, 0.05);
      }

      // Smoothly move the kinematic rigid body
      const currentPos = rigidBodyRef.current.translation();
      const nextX = THREE.MathUtils.lerp(currentPos.x, targetX, 0.8);
      
      rigidBodyRef.current.setNextKinematicTranslation({ x: nextX, y: 1, z: targetZ });
    }
  });

  return (
    <RigidBody ref={rigidBodyRef} type="kinematicPosition" colliders="cuboid" restitution={1} friction={0}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[PADDLE_WIDTH, 1, PADDLE_DEPTH]} />
        <meshStandardMaterial color="#ff00ff" emissive="#aa00aa" emissiveIntensity={1} />
      </mesh>
    </RigidBody>
  );
};

export const AIPaddle = () => {
  const rigidBodyRef = useRef<RapierRigidBody>(null);

  useFrame((state) => {
    if (rigidBodyRef.current) {
      const currentPos = rigidBodyRef.current.translation();
      let targetX = currentPos.x;
      
      // Simple AI: follow ball
      // Ideally we'd pass the ball position here via a global store or ref, 
      // but for simplicity we can just make it sway for now, or fetch the ball's translation if we have a ref to it.
      // Since it's hard to pass ballRef easily without context, let's use a simple sine wave or read scene children
      
      // Temporary simple AI: just move side to side
      targetX = Math.sin(state.clock.elapsedTime * 2) * 6;

      const nextX = THREE.MathUtils.lerp(currentPos.x, targetX, 0.1);
      rigidBodyRef.current.setNextKinematicTranslation({ x: nextX, y: 1, z: -13 });
    }
  });

  return (
    <RigidBody ref={rigidBodyRef} type="kinematicPosition" colliders="cuboid" restitution={1} friction={0}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[PADDLE_WIDTH, 1, PADDLE_DEPTH]} />
        <meshStandardMaterial color="#ff0000" emissive="#aa0000" emissiveIntensity={1} />
      </mesh>
    </RigidBody>
  );
};
