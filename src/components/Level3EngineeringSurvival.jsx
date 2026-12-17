import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { EngineeringSurvivalScene } from '../game/EngineeringSurvivalScene';
import { retroAudio } from '../audio/retroAudio';

export default function Level3EngineeringSurvival({
  onNext,
  unlockAchievement,
  onMarkCompleted,
}) {
  const containerRef = useRef(null);
  const gameRef = useRef(null);
  const sceneRef = useRef(null);

  const [hud, setHud] = useState({ hp: 3, score: 0, bossHp: 3 });
  const [status, setStatus] = useState('playing'); // 'playing' | 'gameover' | 'victory'
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const scene = new EngineeringSurvivalScene({
      onHudUpdate: (data) => setHud(data),
      onGameOver: () => setStatus('gameover'),
      onVictory: () => {
        setStatus('victory');
        unlockAchievement('works_on_laptop');
        onMarkCompleted('level3');
      },
    });
    sceneRef.current = scene;

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: container,
      width: 800,
      height: 460,
      backgroundColor: '#101015',
      pixelArt: true,
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 900 },
          debug: false,
        },
      },
      scene: [scene],
    });

    gameRef.current = game;

    return () => {
      sceneRef.current = null;
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, [runId, unlockAchievement, onMarkCompleted]);

  const handleRestart = () => {
    retroAudio.playClick();
    setStatus('playing');
    setHud({ hp: 3, score: 0, bossHp: 3 });
    setRunId((id) => id + 1);
  };

  const setTouch = (key, value) => {
    if (sceneRef.current) {
      sceneRef.current.setTouchInput(key, value);
    }
  };

  return (
    <section aria-label="Level 03 Engineering Survival">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div>
          <div className="pixel-heading" style={{ fontSize: 11, color: '#8CFA94' }}>
            LEVEL 03 // ENGINEERING SURVIVAL (PHASER)
          </div>
          <h2 className="pixel-heading" style={{ fontSize: 22, color: '#FFDC70', margin: '6px 0 0' }}>
            DEFEAT: {BIRTHDAY_CONFIG.engineeringSurvival.bossName}
          </h2>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="pixel-btn pixel-btn--sm" onClick={handleRestart}>
            RESTART
          </button>
          <button
            type="button"
            className="pixel-btn pixel-btn--green"
            onClick={() => {
              retroAudio.playClick();
              onMarkCompleted('level3');
              onNext();
            }}
          >
            {status === 'victory' ? 'NEXT: ACHIEVEMENT ROOM >>' : 'SKIP LEVEL >>'}
          </button>
        </div>
      </div>

      {/* Advantage Notice + HUD */}
      <div
        className="pixel-panel pixel-panel--purple"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 12,
          padding: '10px 16px',
        }}
      >
        <div style={{ color: '#8CFA94', fontSize: 21 }}>
          HITBOX: EXTRA SMALL — "{BIRTHDAY_CONFIG.engineeringSurvival.advantageMessage}"
        </div>
        <div style={{ display: 'flex', gap: 18 }} className="pixel-heading">
          <span style={{ fontSize: 11, color: '#FF5555' }}>HP: {hud.hp}/3</span>
          <span style={{ fontSize: 11, color: '#FFDC70' }}>SCORE: {hud.score}</span>
        </div>
      </div>

      {/* Game Canvas Container */}
      <div
        className="pixel-panel"
        style={{
          padding: 8,
          position: 'relative',
          background: '#08080c',
        }}
      >
        <div
          ref={containerRef}
          style={{
            width: '100%',
            maxWidth: 800,
            margin: '0 auto',
            aspectRatio: '800 / 460',
          }}
        />

        {status === 'gameover' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(16, 16, 21, 0.9)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              padding: 20,
              textAlign: 'center',
            }}
          >
            <div className="pixel-heading" style={{ fontSize: 24, color: '#FF5555' }}>
              GAME OVER
            </div>
            <div style={{ fontSize: 23 }}>
              A compiler error got you. Score: {hud.score}
            </div>
            <button type="button" className="pixel-btn pixel-btn--yellow" onClick={handleRestart}>
              TRY AGAIN
            </button>
          </div>
        )}

        {status === 'victory' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(16, 16, 21, 0.92)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              padding: 20,
              textAlign: 'center',
            }}
          >
            <div className="pixel-heading" style={{ fontSize: 22, color: '#8CFA94' }}>
              PROJECT SUBMISSION DEFEATED!
            </div>
            <div style={{ fontSize: 24, color: '#FFDC70' }}>
              Final Score: {hud.score} — "It Works on My Laptop!"
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" className="pixel-btn pixel-btn--sm" onClick={handleRestart}>
                REPLAY
              </button>
              <button
                type="button"
                className="pixel-btn pixel-btn--green"
                onClick={() => {
                  retroAudio.playClick();
                  onNext();
                }}
              >
                CONTINUE TO ACHIEVEMENT ROOM &gt;&gt;
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Controls & Mobile Touchpad */}
      <div
        style={{
          marginTop: 12,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ fontSize: 20, color: '#A3A3B8' }}>
          CONTROLS: [A / D] or [LEFT / RIGHT] to Move • [SPACE / W / UP] to Jump • Stomp Boss 3x!
        </div>

        <div className="mobile-controls" style={{ marginTop: 0 }}>
          <button
            type="button"
            className="pixel-btn"
            onPointerDown={() => setTouch('left', true)}
            onPointerUp={() => setTouch('left', false)}
            onPointerLeave={() => setTouch('left', false)}
          >
            &lt; LEFT
          </button>
          <button
            type="button"
            className="pixel-btn"
            onPointerDown={() => setTouch('right', true)}
            onPointerUp={() => setTouch('right', false)}
            onPointerLeave={() => setTouch('right', false)}
          >
            RIGHT &gt;
          </button>
          <button
            type="button"
            className="pixel-btn pixel-btn--yellow"
            onPointerDown={() => setTouch('jump', true)}
            onPointerUp={() => setTouch('jump', false)}
            onPointerLeave={() => setTouch('jump', false)}
          >
            JUMP
          </button>
        </div>
      </div>
    </section>
  );
}
