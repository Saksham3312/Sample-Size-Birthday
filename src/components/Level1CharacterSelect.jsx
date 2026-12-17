import React, { useEffect, useRef, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { OmSprite } from './OmSprite';
import { PixelIcon } from './PixelIcons';
import { retroAudio } from '../audio/retroAudio';

export function Level1CharacterSelect({
  onNext,
  unlockAchievement,
  onMarkCompleted,
  secretOutfit,
  rainbowMode,
  onSpriteClick,
}) {
  const [dlcState, setDlcState] = useState('idle'); // 'idle' | 'running' | 'failed'
  const [terminalStep, setTerminalStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [heightClicks, setHeightClicks] = useState(0);
  const [roastMsg, setRoastMsg] = useState('');
  const [omMood, setOmMood] = useState('idle');
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleHeightStatClick = () => {
    retroAudio.playBeep(330);
    const roasts = BIRTHDAY_CONFIG.heightClickRoasts;
    const msg = roasts[heightClicks % roasts.length];
    setRoastMsg(msg);
    setHeightClicks((c) => c + 1);
    setOmMood((prev) => (prev === 'idle' ? 'annoyed' : 'angry'));
  };

  const handleInstallDlc = () => {
    if (dlcState === 'running') return;
    clearTimers();
    retroAudio.playClick();
    unlockAchievement('compact_build');

    setDlcState('running');
    setTerminalStep(0);
    setProgress(0);
    setOmMood('idle');

    const lines = BIRTHDAY_CONFIG.heightDlc.terminalLines;
    lines.forEach((line, idx) => {
      const t = setTimeout(() => {
        setTerminalStep(idx + 1);
        setProgress(line.progress);

        if (idx === 1) setOmMood('annoyed');
        if (idx === 2) {
          setOmMood('angry');
          retroAudio.playWarning(1);
        }
        if (idx === 3) {
          setOmMood('angry');
          retroAudio.playBeep(700);
        }
        if (idx === 4) {
          setOmMood('furious');
          retroAudio.playError();
        }
        if (idx === 5) {
          setOmMood('furious');
          retroAudio.playWarning(2);
        }
        if (idx === lines.length - 1) {
          const finishTimer = setTimeout(() => {
            setDlcState('failed');
            setProgress(0);
            retroAudio.playError();
            unlockAchievement('factory_locked');
          }, 650);
          timersRef.current.push(finishTimer);
        }
      }, idx * 720);
      timersRef.current.push(t);
    });
  };

  const handleContinue = () => {
    retroAudio.playClick();
    onMarkCompleted('level1');
    onNext();
  };

  const visibleLines = BIRTHDAY_CONFIG.heightDlc.terminalLines.slice(0, terminalStep);

  return (
    <section aria-label="Level 01 Character Selection">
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
          <div className="pixel-heading" style={{ fontSize: 11, color: '#8CFA94' }}>
            LEVEL 01 // CHARACTER SELECTION
          </div>
          <h2 className="pixel-heading" style={{ fontSize: 22, color: '#FFDC70', margin: '6px 0 0' }}>
            PLAYER PROFILE: {BIRTHDAY_CONFIG.characterName}
          </h2>
        </div>

        <button type="button" className="pixel-btn pixel-btn--green" onClick={handleContinue}>
          NEXT: RAGEBAIT SIM &gt;&gt;
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 18,
        }}
      >
        {/* Left column: Character sprite & profile card */}
        <div className="pixel-panel pixel-panel--purple">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              background: '#12121b',
              border: '3px solid #3d3d5c',
              padding: 18,
              marginBottom: 16,
            }}
          >
            <OmSprite
              mood={omMood}
              size={152}
              secretOutfit={secretOutfit}
              rainbow={rainbowMode}
              onClick={() => {
                setOmMood((m) => (m === 'idle' ? 'annoyed' : m === 'annoyed' ? 'angry' : 'furious'));
                onSpriteClick();
              }}
              title="Click Om to poke him"
            />
            <div className="pixel-heading" style={{ fontSize: 14, color: '#FFDC70', marginTop: 10 }}>
              {BIRTHDAY_CONFIG.characterName} ({BIRTHDAY_CONFIG.nickname})
            </div>
            <div style={{ fontSize: 21, color: '#9B7EDE', marginTop: 4 }}>
              Class: {BIRTHDAY_CONFIG.characterClass}
            </div>
            <div style={{ fontSize: 19, color: '#A3A3B8', marginTop: 4 }}>
              Current character height: <strong style={{ color: '#FFDC70' }}>{BIRTHDAY_CONFIG.currentHeight}</strong>
            </div>
          </div>

          {/* Profile Specs */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              marginBottom: 16,
            }}
          >
            {BIRTHDAY_CONFIG.characterProfile.profileFields.map((field) => (
              <div
                key={field.key}
                style={{
                  background: '#12121b',
                  border: '2px solid #3d3d5c',
                  padding: '8px 10px',
                }}
              >
                <div style={{ fontSize: 17, color: '#A3A3B8' }}>{field.label}</div>
                <div className="pixel-heading" style={{ fontSize: 11, color: '#F5F5E7', marginTop: 4 }}>
                  {field.value}
                </div>
              </div>
            ))}
          </div>

          {/* Special Abilities */}
          <div className="pixel-heading" style={{ fontSize: 11, color: '#8CFA94', marginBottom: 10 }}>
            SPECIAL ABILITIES
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {BIRTHDAY_CONFIG.characterProfile.specialAbilities.map((ab) => (
              <div
                key={ab.name}
                style={{
                  background: '#141420',
                  borderLeft: '4px solid #8CFA94',
                  padding: '8px 10px',
                }}
              >
                <div className="pixel-heading" style={{ fontSize: 10, color: '#FFDC70' }}>
                  {ab.name}
                </div>
                <div style={{ fontSize: 19, color: '#F5F5E7', marginTop: 2 }}>{ab.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Stats & Height DLC Terminal */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="pixel-panel">
            <div className="pixel-heading" style={{ fontSize: 12, color: '#FFDC70', marginBottom: 14 }}>
              CHARACTER STATS
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {BIRTHDAY_CONFIG.characterProfile.stats.map((stat) => (
                <div
                  key={stat.key}
                  onClick={stat.clickable ? handleHeightStatClick : undefined}
                  role={stat.clickable ? 'button' : undefined}
                  tabIndex={stat.clickable ? 0 : undefined}
                  onKeyDown={
                    stat.clickable
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleHeightStatClick();
                          }
                        }
                      : undefined
                  }
                  style={{
                    cursor: stat.clickable ? 'pointer' : 'default',
                    padding: stat.clickable ? '6px' : 0,
                    border: stat.clickable ? '2px dashed #3d3d5c' : 'none',
                  }}
                  title={stat.clickable ? 'Click to inspect height stat' : undefined}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 21 }}>
                      {stat.label}
                      {stat.clickable ? ' [?]' : ''}
                    </span>
                    <span className="pixel-heading" style={{ fontSize: 10, color: stat.color }}>
                      {stat.value}/{stat.max}
                    </span>
                  </div>
                  <div className="stat-bar-track">
                    <div
                      className="stat-bar-fill"
                      style={{
                        width: `${(stat.value / stat.max) * 100}%`,
                        background: stat.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {roastMsg && (
              <div
                className="dialogue-box"
                style={{
                  marginTop: 14,
                  borderColor: '#FFDC70',
                  color: '#FFDC70',
                  fontSize: 20,
                  padding: '10px 12px',
                }}
              >
                {roastMsg}
              </div>
            )}
          </div>

          {/* Height DLC Installation */}
          <div className="pixel-panel pixel-panel--yellow">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap',
                marginBottom: 12,
              }}
            >
              <div>
                <div className="pixel-heading" style={{ fontSize: 12, color: '#FFDC70' }}>
                  HEIGHT DLC INSTALLATION
                </div>
                <div style={{ fontSize: 20, color: '#A3A3B8' }}>
                  Target Patch: {BIRTHDAY_CONFIG.currentHeight} -&gt; {BIRTHDAY_CONFIG.attemptedHeight}
                </div>
              </div>

              <button
                type="button"
                className="pixel-btn pixel-btn--yellow"
                onClick={handleInstallDlc}
                disabled={dlcState === 'running'}
              >
                <PixelIcon name="ruler" size={16} />
                {dlcState === 'running'
                  ? 'INSTALLING...'
                  : BIRTHDAY_CONFIG.heightDlc.buttonLabel}
              </button>
            </div>

            {dlcState !== 'idle' && (
              <div className="terminal-box">
                <div style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 19, marginBottom: 4 }}>
                    <span>DLC_INSTALLER.EXE</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="stat-bar-track" style={{ borderColor: '#8CFA94' }}>
                    <div
                      className="stat-bar-fill"
                      style={{
                        width: `${progress}%`,
                        background: dlcState === 'failed' ? '#FF5555' : '#8CFA94',
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {visibleLines.map((line) => (
                    <div
                      key={line.text}
                      style={{
                        color:
                          line.type === 'error'
                            ? '#FF5555'
                            : line.type === 'warn'
                            ? '#FFDC70'
                            : '#8CFA94',
                      }}
                    >
                      &gt; {line.text}
                    </div>
                  ))}
                </div>

                {dlcState === 'failed' && (
                  <div
                    style={{
                      marginTop: 14,
                      padding: 12,
                      border: '3px solid #FF5555',
                      background: '#220b0e',
                      textAlign: 'center',
                    }}
                  >
                    <div className="pixel-heading" style={{ fontSize: 14, color: '#FF5555' }}>
                      {BIRTHDAY_CONFIG.heightDlc.finalBanner}
                    </div>
                    <div style={{ color: '#F5F5E7', fontSize: 20, marginTop: 6 }}>
                      {BIRTHDAY_CONFIG.heightDlc.simpleError}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
