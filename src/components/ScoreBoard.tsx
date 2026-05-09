import { useGameStore } from '../store/useGameStore';
import { useLeapMotion } from '../features/leap-motion/useLeapMotion';

export const ScoreBoard = () => {
  const { scorePlayer, scoreAI, gameStatus, gameMode, winner, startRanked, goToLanding } = useGameStore();
  const { isConnected } = useLeapMotion();

  const modeLabel = gameMode === 'ranked' ? '🏆 Aturan (21 Poin)' : '🎮 Main Bebas';

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0,
      width: '100%', height: '100%',
      pointerEvents: 'none',
      display: 'flex', flexDirection: 'column',
      fontFamily: "'Orbitron', 'Segoe UI', sans-serif",
      color: 'white',
      zIndex: 10,
    }}>
      {/* ── Top HUD ── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        padding: '20px 24px', pointerEvents: 'auto',
      }}>
        {/* AI Score */}
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '11px', letterSpacing: '2px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>AI</div>
          <div style={{ fontSize: '36px', fontWeight: 700, color: '#ff4444', textShadow: '0 0 12px rgba(255,68,68,0.6)' }}>
            {scoreAI}
          </div>
        </div>

        {/* Center Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={{ fontSize: '10px', letterSpacing: '2px', color: 'rgba(255,255,255,0.3)', fontFamily: "'Inter', sans-serif" }}>
            {modeLabel}
          </div>
          <button
            onClick={goToLanding}
            style={{
              padding: '6px 18px', fontSize: '11px', letterSpacing: '1px',
              fontFamily: "'Orbitron', sans-serif",
              background: 'rgba(255,255,255,0.05)',
              color: 'rgba(255,100,255,0.9)',
              border: '1px solid rgba(255,0,255,0.3)',
              borderRadius: '6px', cursor: 'pointer',
              backdropFilter: 'blur(4px)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { (e.target as HTMLButtonElement).style.background = 'rgba(255,0,255,0.15)'; }}
            onMouseLeave={e => { (e.target as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)'; }}
          >
            ← Menu
          </button>
          <div style={{ fontSize: '10px', color: isConnected ? '#00ff88' : '#ff4444', fontFamily: "'Inter', sans-serif" }}>
            {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
          </div>
        </div>

        {/* Player Score */}
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '11px', letterSpacing: '2px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>PLAYER</div>
          <div style={{ fontSize: '36px', fontWeight: 700, color: '#00ffff', textShadow: '0 0 12px rgba(0,255,255,0.6)' }}>
            {scorePlayer}
          </div>
        </div>
      </div>

      {/* ── Game Over Screen (ranked only) ── */}
      {gameStatus === 'gameover' && gameMode === 'ranked' && (
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
          pointerEvents: 'auto',
        }}>
          <div style={{
            textAlign: 'center',
            background: 'rgba(0,0,0,0.6)',
            padding: '60px 80px',
            borderRadius: '24px',
            border: `2px solid ${winner === 'Player' ? '#00ffff' : '#ff4444'}`,
            boxShadow: `0 0 60px ${winner === 'Player' ? 'rgba(0,255,255,0.3)' : 'rgba(255,68,68,0.3)'}`,
          }}>
            <div style={{ fontSize: '64px', marginBottom: '8px' }}>
              {winner === 'Player' ? '🏆' : '💀'}
            </div>
            <h1 style={{
              fontSize: 'clamp(36px, 6vw, 64px)', margin: '0 0 8px 0', fontWeight: 900,
              color: winner === 'Player' ? '#00ffff' : '#ff4444',
              textShadow: `0 0 30px ${winner === 'Player' ? 'rgba(0,255,255,0.6)' : 'rgba(255,68,68,0.6)'}`,
            }}>
              {winner === 'Player' ? 'YOU WIN!' : 'AI WINS!'}
            </h1>
            <p style={{ fontSize: '20px', margin: '0 0 12px 0', color: 'rgba(255,255,255,0.6)', fontFamily: "'Inter', sans-serif" }}>
              {scorePlayer} — {scoreAI}
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '36px', flexWrap: 'wrap' }}>
              <button
                onClick={startRanked}
                style={{
                  padding: '14px 32px', fontSize: '14px', fontFamily: "'Orbitron', sans-serif",
                  fontWeight: 700, letterSpacing: '1px',
                  color: '#000',
                  background: winner === 'Player' ? 'linear-gradient(135deg, #00ffff, #0088ff)' : 'linear-gradient(135deg, #ff4444, #ff8800)',
                  border: 'none', borderRadius: '8px', cursor: 'pointer',
                  boxShadow: `0 0 25px ${winner === 'Player' ? 'rgba(0,200,255,0.5)' : 'rgba(255,100,0,0.5)'}`,
                }}
              >
                Main Lagi
              </button>
              <button
                onClick={goToLanding}
                style={{
                  padding: '14px 32px', fontSize: '14px', fontFamily: "'Orbitron', sans-serif",
                  fontWeight: 700, letterSpacing: '1px',
                  color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', cursor: 'pointer',
                }}
              >
                Menu Utama
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

