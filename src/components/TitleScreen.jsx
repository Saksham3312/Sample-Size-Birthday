import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { OmSprite } from './OmSprite';
import { PixelIcon } from './PixelIcons';
import { retroAudio } from '../audio/retroAudio';

export function TitleScreen({
  onStart,
  onOpenLevelSelect,
  muted,
  onToggleMute,
  secretOutfit,
  rainbowMode,
  onSpriteClick,
  newGamePlus,
}) {
  const canvasRef = useRef(null);
  const titleRef = useRef(null);

  // Animated pixel starfield
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 75 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speed: 0.4 + Math.random() * 1.4,
      size: Math.random() > 0.7 ? 4 : 2,
      color: Math.random() > 0.8 ? '#FFDC70' : Math.random() > 0.5 ? '#9B7EDE' : '#F5F5E7',
    }));

    const render = () => {
      ctx.fillStyle = '#101015';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        s.y += s.speed;
        if (s.y > canvas.height) {
          s.y = 0;
          s.x = Math.random() * canvas.width;
        }
        ctx.fillStyle = s.color;
        ctx.fillRect(Math.floor(s.x), Math.floor(s.y), s.size, s.size);
      }
      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    if (!titleRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.title-anim', {
        y: -18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'steps(6)',
      });
    }, titleRef);
    return () => ctx.revert();
  }, []);

  const handlePressStart = () => {
    retroAudio.playClick();
    retroAudio.startMusic('arcade');
    onStart();
  };

  const handleFullscreen = () => {
    retroAudio.playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div
      ref={titleRef}
      style={{
        position: 'relative',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px 12px',
        overflow: 'hidden',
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

      <div
        className="pixel-panel pixel-panel--purple"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 760,
          textAlign: 'center',
          background: 'rgba(28, 28, 40, 0.94)',
          borderWidth: 6,
          padding: '28px 20px',
        }}
      >
        <div
          className="title-anim"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <span className="pixel-heading" style={{ fontSize: 10, color: '#8CFA94' }}>
            1P: OM {newGamePlus > 0 ? `(NG+${newGamePlus})` : ''}
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="pixel-btn pixel-btn--sm"
              onClick={() => {
                retroAudio.playClick();
                onToggleMute();
              }}
              aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            >
              <PixelIcon name={muted ? 'speaker-off' : 'speaker-on'} size={16} />
              {muted ? 'MUTED' : 'SOUND'}
            </button>
            <button
              type="button"
              className="pixel-btn pixel-btn--sm"
              onClick={handleFullscreen}
              aria-label="Toggle fullscreen"
            >
              <PixelIcon name="fullscreen" size={16} />
              FULLSCREEN
            </button>
          </div>
        </div>

        <h1
          className="pixel-heading title-anim"
          style={{
            fontSize: 'clamp(26px, 5vw, 46px)',
            color: '#FFDC70',
            margin: '8px 0 10px',
            textShadow: '4px 4px 0 #101015, 6px 6px 0 #9B7EDE',
          }}
        >
          {BIRTHDAY_CONFIG.titleScreen.mainTitle}
        </h1>

        <div
          className="pixel-heading title-anim"
          style={{
            fontSize: 'clamp(12px, 2.2vw, 18px)',
            color: '#8CFA94',
            marginBottom: 12,
          }}
        >
          {BIRTHDAY_CONFIG.titleScreen.edition}
        </div>

        <p
          className="title-anim"
          style={{
            fontSize: 24,
            color: '#F5F5E7',
            margin: '0 0 22px',
          }}
        >
          {BIRTHDAY_CONFIG.titleScreen.subtitle}
        </p>

        <div className="title-anim" style={{ margin: '10px 0 22px' }}>
          <OmSprite
            mood="idle"
            size={136}
            secretOutfit={secretOutfit}
            rainbow={rainbowMode}
            onClick={onSpriteClick}
            title="Click Om if you dare"
          />
        </div>

        <div
          className="title-anim"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <button
            type="button"
            className="pixel-btn pixel-btn--green"
            style={{ fontSize: 15, padding: '16px 28px' }}
            onClick={handlePressStart}
          >
            <span className="blink">PRESS START</span>
          </button>

          <button
            type="button"
            className="pixel-btn pixel-btn--sm"
            onClick={() => {
              retroAudio.playClick();
              retroAudio.startMusic('arcade');
              onOpenLevelSelect();
            }}
          >
            LEVEL SELECT
          </button>
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 18,
            color: '#A3A3B8',
            borderTop: '2px solid #3d3d5c',
            paddingTop: 12,
          }}
        >
          TIP: PRESS [~] FOR DEV PATCH NOTES • TRY THE KONAMI CODE • CLICK OM REPEATEDLY
        </div>
      </div>
    </div>
  );
}
