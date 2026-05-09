import { useGameStore } from './store/useGameStore';
import { LandingPage } from './components/LandingPage';
import { GameScene } from './features/pong-game/GameScene';
import { ScoreBoard } from './components/ScoreBoard';

function App() {
  const gameStatus = useGameStore((s) => s.gameStatus);

  if (gameStatus === 'landing') {
    return <LandingPage />;
  }

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <GameScene />
      <ScoreBoard />
    </div>
  );
}

export default App;
