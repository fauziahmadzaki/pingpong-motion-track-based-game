import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Arena } from './Arena';
import { Ball } from './Ball';
import { PlayerPaddle, AIPaddle } from './Paddle';
import { PerspectiveCamera, Environment, OrbitControls } from '@react-three/drei';

export const GameScene = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#050510' }}>
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 15, 20]} fov={50} />
        <OrbitControls target={[0, 0, 0]} maxPolarAngle={Math.PI / 2} />
        
        <ambientLight intensity={0.5} />
        <directionalLight 
          castShadow 
          position={[10, 20, 10]} 
          intensity={1.5} 
          shadow-mapSize={[2048, 2048]} 
        />
        
        {/* Adds reflections/environment lighting */}
        <Environment preset="city" />

        <Physics gravity={[0, 0, 0]}>
          <Arena />
          <Ball />
          <PlayerPaddle />
          <AIPaddle />
        </Physics>

        {/* Neon Bloom Effect */}
        <EffectComposer>
          <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};
