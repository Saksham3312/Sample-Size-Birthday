import React, { useState } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { OmSprite } from './OmSprite';
import { retroAudio } from '../audio/retroAudio';

export function Level2Ragebait({
  onNext,
  unlockAchievement,
  onMarkCompleted,
  secretOutfit,
  rainbowMode,
  onSpriteClick,
}) {
  const [rage, setRage] = useState(0);
  const [dialogue, setDialogue] = useState(
    BIRTHDAY_CONFIG.ragebaitSimulator.thresholdDialogue[0].text
  );
  const [bossActivated, setBossActivated] = useState(false);

  const getMood = () => {
    if (rage >= 100) return 'boss';
    if (rage >= 75) return 'furious';
    if (rage >= 50) return 'angry';
    if (rage >= 20) return 'annoyed';
    return 'idle';
  };

  const handleBait = (btn) => {
    if (rage >= 100) return;

    const nextRage = Math.min(100, rage + btn.delta);
    setRage(nextRage);

    if (nextRage >= 100) {
      setDialogue('FINAL BOSS ACTIVATED!!');
      setBossActivated(true);
      retroAudio.playBoss();
      unlockAchievement('min_height_max_anger');
      unlockAchievement('ragebait_victim');
      onMarkCompleted('level2');
    } else {
      setDialogue(btn.line);
      retroAudio.playWarning(nextRage > 60 ? 2 : 1);
    }
  };

  const handleReset = () => {
    retroAudio.playClick();
    setRage(0);
    setBossActivated(false);
    setDialogue(BIRTHDAY_CONFIG.ragebaitSimulator.thresholdDialogue[0].text);
  };

  const handleContinue = () => {
    retroAudio.playClick();
    onMarkCompleted('level2');
    onNext();
  };

  const redIntensity = (rage / 100) * 0.42;
  const stageShake =
    rage >= 100 ? 'shake-heavy' : rage >= 60 ? 'shake-light' : '';

  return (
    <section aria-label="Level 02 Ragebait Simulator">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div>
          <div className="pixel-heading" style={{ fontSize: 11, color: '#FF5555' }}>
            LEVEL 02 // RAGEBAIT SIMULATOR
          </div>
          <h2 className="pixel-heading" style={{ fontSize: 22, color: '#FFDC70', margin: '6px 0 0' }}>
            INSTABILITY TEST: OM
          </h2>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="pixel-btn pixel-btn--sm" onClick={handleReset}>
            RESET OM
          </button>
          <button
            type="button"
            className="pixel-btn pixel-btn--green"
            onClick={handleContinue}
          >
            {bossActivated ? 'CONTINUE TO LEVEL 03 >>' : 'SKIP TO LEVEL 03 >>'}
          </button>
        </div>
      </div>

      <div
        className={`pixel-panel ${stageShake}`}
        style={{
          background: `linear-gradient(rgba(255, 45, 45, ${redIntensity}), rgba(28, 28, 40, 0.96))`,
          borderColor: rage >= 75 ? '#FF5555' : '#3d3d5c',
          transition: 'background 0.25s ease',
        }}
      >
        {/* Rage Meter */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span className="pixel-heading" style={{ fontSize: 12, color: '#FFDC70' }}>
              RAGE METER
            </span>
            <span
              className="pixel-heading"
              style={{
                fontSize: 13,
                color: rage >= 80 ? '#FF5555' : rage >= 40 ? '#FFDC70' : '#8CFA94',
              }}
            >
              {rage}%
            </span>
          </div>
          <div className="stat-bar-track" style={{ height: 26, borderWidth: 3 }}>
            <div
              className="stat-bar-fill"
              style={{
                width: `${rage}%`,
                background:
                  rage >= 80 ? '#FF5555' : rage >= 40 ? '#FFDC70' : '#8CFA94',
              }}
            />
          </div>
        </div>

        {/* Arena */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(16, 16, 21, 0.78)',
              border: '3px solid #3d3d5c',
              padding: '22px 14px',
              minHeight: 280,
            }}
          >
            <div
              className="dialogue-box"
              style={{
                marginBottom: 16,
                width: '100%',
                textAlign: 'center',
                borderColor: rage >= 80 ? '#FF5555' : '#F5F5E7',
                color: rage >= 80 ? '#FF5555' : '#F5F5E7',
                fontSize: 23,
              }}
            >
              "{dialogue}"
            </div>

            <OmSprite
              mood={getMood()}
              size={156}
              secretOutfit={secretOutfit}
              rainbow={rainbowMode}
              onClick={onSpriteClick}
              title="Click Om"
            />

            {bossActivated && (
              <div
                className="pixel-heading blink"
                style={{
                  marginTop: 14,
                  fontSize: 14,
                  color: '#FF5555',
                  background: '#101015',
                  padding: '8px 14px',
                  border: '3px solid #FFDC70',
                }}
              >
                FINAL BOSS ACTIVATED
              </div>
            )}
          </div>

          {/* Ragebait Buttons */}
          <div>
            <div className="pixel-heading" style={{ fontSize: 11, color: '#8CFA94', marginBottom: 12 }}>
              SELECT RAGEBAIT ACTION:
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: 10,
              }}
            >
              {BIRTHDAY_CONFIG.ragebaitSimulator.buttons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  className="pixel-btn"
                  style={{ justifyContent: 'space-between', textAlign: 'left' }}
                  onClick={() => handleBait(btn)}
                  disabled={rage >= 100}
                >
                  <span>{btn.label}</span>
                  <span style={{ color: '#FF5555' }}>+{btn.delta}%</span>
                </button>
              ))}
            </div>

            {bossActivated && (
              <div
                className="pixel-panel pixel-panel--green"
                style={{ marginTop: 16, textAlign: 'center' }}
              >
                <div style={{ fontSize: 21, marginBottom: 10 }}>
                  Ragebait simulation complete. Om is officially fuming.
                </div>
                <button
                  type="button"
                  className="pixel-btn pixel-btn--green"
                  onClick={handleContinue}
                >
                  ENTER LEVEL 03: ENGINEERING SURVIVAL &gt;&gt;
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
