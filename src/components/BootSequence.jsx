import React, { useEffect, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { retroAudio } from '../audio/retroAudio';

export function BootSequence({ onComplete }) {
  const [visibleCount, setVisibleCount] = useState(1);
  const messages = BIRTHDAY_CONFIG.bootSequence;

  useEffect(() => {
    if (visibleCount >= messages.length) {
      const doneTimer = setTimeout(() => {
        onComplete();
      }, 950);
      return () => clearTimeout(doneTimer);
    }

    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, 520);

    return () => clearTimeout(timer);
  }, [visibleCount, messages.length, onComplete]);

  const handleSkip = () => {
    retroAudio.playClick();
    onComplete();
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px 16px',
        background: '#08080c',
      }}
    >
      <div
        className="pixel-panel pixel-panel--green"
        style={{
          width: '100%',
          maxWidth: 680,
          background: '#0a0d0c',
        }}
      >
        <div
          className="pixel-heading"
          style={{
            fontSize: 11,
            color: '#8CFA94',
            marginBottom: 16,
            borderBottom: '2px solid #263b29',
            paddingBottom: 10,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>SAMPLE-BIOS v5.2</span>
          <span>MEM: 640K OK</span>
        </div>

        <div style={{ minHeight: 240, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {messages.slice(0, visibleCount).map((item, idx) => {
            const color =
              item.tone === 'danger'
                ? '#FF5555'
                : item.tone === 'warn'
                ? '#FFDC70'
                : item.tone === 'success'
                ? '#8CFA94'
                : '#F5F5E7';
            return (
              <div
                key={item.text}
                style={{
                  color,
                  fontSize: 25,
                  letterSpacing: '0.03em',
                }}
              >
                <span style={{ color: '#9B7EDE', marginRight: 10 }}>{'>'}</span>
                {item.text}
                {idx === visibleCount - 1 && (
                  <span className="blink" style={{ marginLeft: 8, color: '#8CFA94' }}>
                    _
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="pixel-btn pixel-btn--sm" onClick={handleSkip}>
            SKIP BOOT &gt;&gt;
          </button>
        </div>
      </div>
    </div>
  );
}
