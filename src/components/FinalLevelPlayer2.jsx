import React, { useEffect, useRef, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { OmSprite, Player2Sprite } from './OmSprite';
import { retroAudio } from '../audio/retroAudio';

export function FinalLevelPlayer2({
  onNext,
  unlockAchievement,
  onMarkCompleted,
  secretOutfit,
}) {
  const fullText = BIRTHDAY_CONFIG.finalMessage;
  const [typedLen, setTypedLen] = useState(0);
  const [showPrompt, setShowPrompt] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    retroAudio.startMusic('rooftop');
    return () => {
      retroAudio.startMusic('arcade');
    };
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (typedLen >= fullText.length) {
      const pauseTimer = setTimeout(() => {
        setShowPrompt(true);
      }, 1100);
      return () => clearTimeout(pauseTimer);
    }

    const t = setTimeout(() => {
      setTypedLen((n) => n + 1);
      if (typedLen % 4 === 0) retroAudio.playType();
    }, 28);
    return () => clearTimeout(t);
  }, [typedLen, fullText.length]);

  // Rooftop stars + fireworks/confetti canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * (canvas.height * 0.62),
      phase: Math.random() * Math.PI * 2,
      size: Math.random() > 0.7 ? 3 : 2,
    }));

    const buildings = Array.from({ length: 18 }, (_, i) => ({
      x: (i * canvas.width) / 17,
      w: Math.max(36, canvas.width / 16),
      h: 70 + ((i * 37) % 110),
    }));

    const particles = [];
    const colors = ['#FFDC70', '#8CFA94', '#9B7EDE', '#FF5555', '#F5F5E7'];

    const spawnFirework = () => {
      const cx = 60 + Math.random() * (canvas.width - 120);
      const cy = 40 + Math.random() * (canvas.height * 0.45);
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 24; i += 1) {
        const angle = (Math.PI * 2 * i) / 24;
        const speed = 1.2 + Math.random() * 2.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 65,
          color,
        });
      }
      retroAudio.playFirework();
    };

    let frame = 0;
    const render = () => {
      frame += 1;
      ctx.fillStyle = '#0d0f1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Twinkling stars
      stars.forEach((s) => {
        const alpha = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.025 + s.phase));
        ctx.fillStyle = `rgba(245, 245, 231, ${alpha})`;
        ctx.fillRect(Math.floor(s.x), Math.floor(s.y), s.size, s.size);
      });

      // Pixel moon
      ctx.fillStyle = '#FFDC70';
      ctx.fillRect(canvas.width - 96, 36, 36, 36);
      ctx.fillStyle = '#0d0f1a';
      ctx.fillRect(canvas.width - 84, 36, 24, 24);

      // Pixel city skyline
      const baseY = canvas.height;
      buildings.forEach((b, idx) => {
        ctx.fillStyle = '#151828';
        ctx.fillRect(Math.floor(b.x), baseY - b.h, Math.ceil(b.w), b.h);
        ctx.fillStyle = idx % 2 === 0 ? '#FFDC70' : '#9B7EDE';
        for (let wy = baseY - b.h + 12; wy < baseY - 24; wy += 18) {
          for (let wx = b.x + 8; wx < b.x + b.w - 10; wx += 14) {
            if ((wx + wy + idx) % 3 !== 0) {
              ctx.fillRect(Math.floor(wx), Math.floor(wy), 5, 7);
            }
          }
        }
      });

      // Fireworks when celebrating
      if (celebrating) {
        if (frame % 26 === 0) spawnFirework();
        for (let i = particles.length - 1; i >= 0; i -= 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.03;
          p.life -= 1;
          ctx.fillStyle = p.color;
          ctx.fillRect(Math.floor(p.x), Math.floor(p.y), 4, 4);
          if (p.life <= 0) particles.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [celebrating]);

  const handleContinue = () => {
    if (celebrating) return;
    retroAudio.playAchievement();
    unlockAchievement('level_up');
    onMarkCompleted('final');
    setCelebrating(true);
    setTimeout(() => {
      onNext();
    }, 3200);
  };

  return (
    <section aria-label="Final Level Player 2">
      <div
        className="pixel-panel pixel-panel--purple"
        style={{
          position: 'relative',
          overflow: 'hidden',
          padding: 0,
          minHeight: 540,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
          }}
        />

        {/* Top Dialogue */}
        <div style={{ position: 'relative', zIndex: 2, padding: '24px 20px 10px' }}>
          <div className="pixel-heading" style={{ fontSize: 10, color: '#9B7EDE', marginBottom: 12 }}>
            FINAL LEVEL // ROOFTOP — PLAYER 2
          </div>

          <div
            className="dialogue-box"
            style={{
              background: 'rgba(16, 16, 24, 0.9)',
              borderColor: '#9B7EDE',
              whiteSpace: 'pre-line',
              minHeight: 220,
              fontSize: 23,
              lineHeight: 1.45,
            }}
          >
            {fullText.slice(0, typedLen)}
            {typedLen < fullText.length && (
              <span className="blink" style={{ color: '#FFDC70' }}>
                _
              </span>
            )}
          </div>

          {typedLen < fullText.length && (
            <div style={{ marginTop: 8, textAlign: 'right' }}>
              <button
                type="button"
                className="pixel-btn pixel-btn--sm"
                onClick={() => setTypedLen(fullText.length)}
              >
                FINISH TEXT
              </button>
            </div>
          )}

          {showPrompt && (
            <div
              className="pixel-panel pixel-panel--yellow"
              style={{
                marginTop: 16,
                background: 'rgba(20, 20, 32, 0.95)',
                textAlign: 'center',
              }}
            >
              <div className="pixel-heading" style={{ fontSize: 14, color: '#FFDC70' }}>
                {BIRTHDAY_CONFIG.finalBanner.headline}
              </div>
              <div className="pixel-heading" style={{ fontSize: 11, color: '#8CFA94', marginTop: 8 }}>
                {BIRTHDAY_CONFIG.finalBanner.subline}
              </div>

              <div
                style={{
                  marginTop: 16,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: 23 }}>{BIRTHDAY_CONFIG.finalBanner.prompt}</span>
                <button
                  type="button"
                  className="pixel-btn pixel-btn--green"
                  onClick={handleContinue}
                >
                  YES
                </button>
                <button
                  type="button"
                  className="pixel-btn pixel-btn--yellow"
                  onClick={handleContinue}
                >
                  YES
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Rooftop ledge with Om & Saksham */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            marginTop: 24,
            padding: '0 24px',
            borderBottom: '26px solid #222234',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            gap: 16,
          }}
        >
          <OmSprite mood="happy" size={88} secretOutfit={secretOutfit} />
          <Player2Sprite size={102} />
        </div>
      </div>
    </section>
  );
}
