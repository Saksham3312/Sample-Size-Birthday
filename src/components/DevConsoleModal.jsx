import React, { useState } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { retroAudio } from '../audio/retroAudio';

export function DevConsoleModal({
  isOpen,
  onClose,
  secretOutfit,
  onUnlockOutfit,
  rainbowMode,
  onToggleRainbow,
  onResetAll,
}) {
  const [cheatInput, setCheatInput] = useState('');
  const [cheatFeedback, setCheatFeedback] = useState('');

  if (!isOpen) return null;

  const handleCheatSubmit = (e) => {
    e.preventDefault();
    const code = cheatInput.trim().toUpperCase();
    if (code === 'ENGINEER' || code === '5FT2' || code === 'SAMPLESIZE') {
      retroAudio.playAchievement();
      onUnlockOutfit();
      setCheatFeedback('CHEAT ACCEPTED: Secret Engineering Visor Outfit equipped!');
    } else if (code === 'RAINBOW') {
      retroAudio.playAchievement();
      onToggleRainbow();
      setCheatFeedback('CHEAT ACCEPTED: Rainbow Mode toggled!');
    } else {
      retroAudio.playError();
      setCheatFeedback('UNKNOWN CODE. Hint: Try ENGINEER or 5FT2.');
    }
    setCheatInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer Console and Patch Notes"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 980,
        background: 'rgba(10, 10, 15, 0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        className="pixel-panel pixel-panel--green"
        style={{ width: '100%', maxWidth: 620, maxHeight: '90vh', overflowY: 'auto' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <span className="pixel-heading" style={{ fontSize: 12, color: '#8CFA94' }}>
            DEV CONSOLE // PATCH NOTES
          </span>
          <button
            type="button"
            className="pixel-btn pixel-btn--sm pixel-btn--red"
            onClick={() => {
              retroAudio.playClick();
              onClose();
            }}
          >
            CLOSE [X]
          </button>
        </div>

        <div className="terminal-box" style={{ marginBottom: 16 }}>
          {BIRTHDAY_CONFIG.patchNotes.map((line, i) => (
            <div
              key={line}
              style={{
                color: i === 0 ? '#FFDC70' : line.includes("5'3\"") ? '#FF5555' : '#8CFA94',
                marginBottom: i === 0 ? 8 : 3,
              }}
            >
              {line}
            </div>
          ))}
        </div>

        <form onSubmit={handleCheatSubmit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            type="text"
            value={cheatInput}
            onChange={(e) => setCheatInput(e.target.value)}
            placeholder="Enter cheat code (e.g. ENGINEER)..."
            aria-label="Cheat code input"
            style={{
              flex: 1,
              minWidth: 200,
              background: '#101015',
              border: '3px solid #3d3d5c',
              color: '#F5F5E7',
              padding: '8px 12px',
              fontSize: 20,
            }}
          />
          <button type="submit" className="pixel-btn pixel-btn--yellow pixel-btn--sm">
            EXECUTE
          </button>
        </form>

        {cheatFeedback && (
          <div style={{ marginTop: 8, color: '#FFDC70', fontSize: 19 }}>{cheatFeedback}</div>
        )}

        <div
          style={{
            marginTop: 16,
            paddingTop: 12,
            borderTop: '2px solid #3d3d5c',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 18, color: '#A3A3B8' }}>
            OUTFIT: {secretOutfit ? 'UNLOCKED' : 'DEFAULT'} • RAINBOW: {rainbowMode ? 'ON' : 'OFF'}
          </div>
          <button
            type="button"
            className="pixel-btn pixel-btn--sm pixel-btn--red"
            onClick={() => {
              retroAudio.playError();
              onResetAll();
              onClose();
            }}
          >
            WIPE SAVE DATA
          </button>
        </div>
      </div>
    </div>
  );
}
