import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/useGameStore';
import { useLeapMotion } from '../features/leap-motion/useLeapMotion';

export const LandingPage = () => {
  const { startFreeplay, startRanked } = useGameStore();
  const { isConnected } = useLeapMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated particle background via Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; radius: number; alpha: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(0, 255, 255, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 255, ${p.alpha})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div style={{
      position: 'relative',
      width: '100vw',
      height: '100vh',
      overflowY: 'auto',
      background: 'radial-gradient(ellipse at 50% 30%, #0a0a2e 0%, #050510 60%, #000008 100%)',
      fontFamily: "'Orbitron', 'Segoe UI', sans-serif",
      color: 'white',
    }}>
      {/* Particle Canvas */}
      <canvas ref={canvasRef} style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* ====== HERO SECTION ====== */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        textAlign: 'center',
      }}>
        {/* Connection Status */}
        <div style={{
          position: 'absolute', top: '24px', right: '24px',
          display: 'flex', alignItems: 'center', gap: '8px',
          fontSize: '12px', fontFamily: "'Inter', sans-serif",
          color: isConnected ? '#00ff88' : '#ff4444',
          background: 'rgba(0,0,0,0.4)',
          padding: '6px 14px', borderRadius: '99px',
          border: `1px solid ${isConnected ? 'rgba(0,255,136,0.3)' : 'rgba(255,68,68,0.3)'}`,
        }}>
          <span style={{
            display: 'inline-block', width: 8, height: 8, borderRadius: '50%',
            background: isConnected ? '#00ff88' : '#ff4444',
            boxShadow: isConnected ? '0 0 8px #00ff88' : '0 0 8px #ff4444',
          }} />
          {isConnected ? 'Leap Motion Connected' : 'Leap Motion Disconnected'}
        </div>

        {/* Badge */}
        <div style={{
          fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase',
          color: '#00ffff', opacity: 0.7, marginBottom: '16px',
          fontFamily: "'Inter', sans-serif",
        }}>
          Hand Tracking Game
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(60px, 12vw, 120px)',
          fontWeight: 900,
          margin: '0 0 8px 0',
          letterSpacing: '8px',
          background: 'linear-gradient(135deg, #00ffff 0%, #0088ff 50%, #ff00ff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 0 40px rgba(0, 200, 255, 0.4))',
          lineHeight: 1,
        }}>
          AIR PONG
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(14px, 2vw, 18px)',
          color: 'rgba(200, 220, 255, 0.7)',
          margin: '0 0 56px 0',
          fontFamily: "'Inter', sans-serif",
          fontWeight: 300,
          letterSpacing: '1px',
        }}>
          Kendalikan paddle dengan gerakan tangan Anda di udara
        </p>

        {/* Mode Buttons */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {/* Freeplay */}
          <button
            onClick={startFreeplay}
            style={{
              padding: '18px 40px',
              fontSize: '16px',
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#00ffff',
              background: 'transparent',
              border: '2px solid #00ffff',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.15), inset 0 0 20px rgba(0, 255, 255, 0.05)',
              minWidth: '220px',
            }}
            onMouseEnter={e => {
              (e.target as HTMLButtonElement).style.background = 'rgba(0,255,255,0.1)';
              (e.target as HTMLButtonElement).style.boxShadow = '0 0 35px rgba(0,255,255,0.4), inset 0 0 25px rgba(0,255,255,0.1)';
              (e.target as HTMLButtonElement).style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={e => {
              (e.target as HTMLButtonElement).style.background = 'transparent';
              (e.target as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(0,255,255,0.15), inset 0 0 20px rgba(0,255,255,0.05)';
              (e.target as HTMLButtonElement).style.transform = 'translateY(0)';
            }}
          >
            🎮 Main Bebas
          </button>

          {/* Ranked */}
          <button
            onClick={startRanked}
            style={{
              padding: '18px 40px',
              fontSize: '16px',
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#000',
              background: 'linear-gradient(135deg, #00ffff, #0088ff)',
              border: '2px solid transparent',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: '0 0 30px rgba(0, 200, 255, 0.4)',
              minWidth: '220px',
            }}
            onMouseEnter={e => {
              (e.target as HTMLButtonElement).style.transform = 'translateY(-2px)';
              (e.target as HTMLButtonElement).style.boxShadow = '0 0 50px rgba(0,200,255,0.6)';
            }}
            onMouseLeave={e => {
              (e.target as HTMLButtonElement).style.transform = 'translateY(0)';
              (e.target as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(0,200,255,0.4)';
            }}
          >
            🏆 Main Dengan Aturan
          </button>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: 'absolute', bottom: '32px',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '8px', opacity: 0.5, animation: 'bounce 2s infinite',
          fontFamily: "'Inter', sans-serif", fontSize: '13px',
        }}>
          <span>Cara Bermain</span>
          <span style={{ fontSize: '20px' }}>↓</span>
        </div>
      </div>

      {/* ====== HOW TO PLAY SECTION ====== */}
      <div style={{
        position: 'relative', zIndex: 1,
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '60px 20px',
        background: 'rgba(0,0,0,0.3)',
        backdropFilter: 'blur(4px)',
      }}>
        <h2 style={{
          fontSize: 'clamp(28px, 5vw, 48px)',
          fontWeight: 700,
          letterSpacing: '4px',
          margin: '0 0 12px 0',
          color: '#00ffff',
          textShadow: '0 0 20px rgba(0,255,255,0.5)',
        }}>
          CARA BERMAIN
        </h2>
        <p style={{
          color: 'rgba(200,220,255,0.5)', margin: '0 0 60px 0',
          fontFamily: "'Inter', sans-serif", fontSize: '14px', letterSpacing: '1px',
        }}>
          Tiga langkah mudah untuk mulai bermain
        </p>

        <div style={{
          display: 'flex', gap: '24px',
          flexWrap: 'wrap', justifyContent: 'center',
          maxWidth: '1100px', width: '100%',
        }}>
          {[
            {
              step: '01',
              icon: '🖐️',
              title: 'Siapkan Perangkat',
              desc: 'Pastikan Leap Motion Controller sudah terhubung ke komputer Anda dan server Python sudah aktif. Indikator di pojok kanan atas akan berwarna hijau bila terhubung.',
              color: '#00ffff',
            },
            {
              step: '02',
              icon: '✋',
              title: 'Gerakkan Tangan',
              desc: 'Letakkan tangan Anda di atas sensor Leap Motion. Geser tangan ke kiri dan kanan untuk menggerakkan paddle. Paddle mengikuti posisi horizontal telapak tangan Anda secara real-time.',
              color: '#0088ff',
            },
            {
              step: '03',
              icon: '🏓',
              title: 'Pantulkan Bola!',
              desc: 'Jangan biarkan bola melewati paddle Anda. Di mode Aturan, siapa yang mencapai 21 poin duluan menang. Di mode Bebas, bermain sepuasnya tanpa batas waktu!',
              color: '#ff00ff',
            },
          ].map((item) => (
            <div key={item.step} style={{
              flex: '1 1 280px', maxWidth: '340px',
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${item.color}22`,
              borderRadius: '20px',
              padding: '40px 32px',
              position: 'relative',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              boxShadow: `0 0 30px ${item.color}11`,
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 16px 50px ${item.color}33`;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${item.color}11`;
            }}>
              {/* Step number */}
              <div style={{
                position: 'absolute', top: '20px', right: '24px',
                fontSize: '48px', fontWeight: 900, opacity: 0.08,
                color: item.color, letterSpacing: '-2px',
              }}>
                {item.step}
              </div>

              {/* Icon */}
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>{item.icon}</div>

              {/* Title */}
              <h3 style={{
                fontSize: '18px', fontWeight: 700, margin: '0 0 12px 0',
                color: item.color, letterSpacing: '1px',
              }}>
                {item.title}
              </h3>

              {/* Desc */}
              <p style={{
                fontSize: '14px', lineHeight: 1.7, margin: 0,
                color: 'rgba(200,220,255,0.65)',
                fontFamily: "'Inter', sans-serif",
              }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Mode comparison table */}
        <div style={{
          marginTop: '64px', width: '100%', maxWidth: '600px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(0,255,255,0.1)',
          borderRadius: '16px', overflow: 'hidden',
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Inter', sans-serif" }}>
            <thead>
              <tr style={{ background: 'rgba(0,255,255,0.08)' }}>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', letterSpacing: '2px', color: '#00ffff' }}>FITUR</th>
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: '12px', letterSpacing: '2px', color: '#00ffff' }}>🎮 BEBAS</th>
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: '12px', letterSpacing: '2px', color: '#00ffff' }}>🏆 ATURAN</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Skor Ditampilkan', '✓', '✓'],
                ['Batas Pemenang (21 poin)', '✗', '✓'],
                ['Game Over Screen', '✗', '✓'],
                ['Bermain Tanpa Batas', '✓', '✗'],
              ].map(([feature, free, ranked], i) => (
                <tr key={i} style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '14px 24px', fontSize: '14px', color: 'rgba(200,220,255,0.7)' }}>{feature}</td>
                  <td style={{ padding: '14px 24px', textAlign: 'center', color: free === '✓' ? '#00ff88' : '#ff4444', fontSize: '16px' }}>{free}</td>
                  <td style={{ padding: '14px 24px', textAlign: 'center', color: ranked === '✓' ? '#00ff88' : '#ff4444', fontSize: '16px' }}>{ranked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA at bottom */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '48px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={startFreeplay}
            style={{
              padding: '14px 32px', fontSize: '15px',
              fontFamily: "'Orbitron', sans-serif", fontWeight: 700,
              color: '#00ffff', background: 'transparent',
              border: '2px solid #00ffff', borderRadius: '8px', cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { (e.target as HTMLButtonElement).style.background = 'rgba(0,255,255,0.1)'; }}
            onMouseLeave={e => { (e.target as HTMLButtonElement).style.background = 'transparent'; }}
          >
            🎮 Main Bebas
          </button>
          <button
            onClick={startRanked}
            style={{
              padding: '14px 32px', fontSize: '15px',
              fontFamily: "'Orbitron', sans-serif", fontWeight: 700,
              color: '#000', background: 'linear-gradient(135deg, #00ffff, #0088ff)',
              border: '2px solid transparent', borderRadius: '8px', cursor: 'pointer',
              transition: 'all 0.2s ease', boxShadow: '0 0 25px rgba(0,200,255,0.4)',
            }}
          >
            🏆 Main Dengan Aturan
          </button>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: '80px', fontSize: '12px', opacity: 0.3,
          fontFamily: "'Inter', sans-serif", letterSpacing: '2px',
        }}>
          POWERED BY ULTRALEAP HAND TRACKING
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Inter:wght@300;400;600&display=swap');
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050510; }
        ::-webkit-scrollbar-thumb { background: #00ffff44; border-radius: 4px; }
      `}</style>
    </div>
  );
};
