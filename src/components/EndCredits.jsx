import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { retroAudio } from '../audio/retroAudio';

export function EndCredits({ onNewGamePlus, onLevelSelect }) {
  const scrollRef = useRef(null);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (!scrollRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        scrollRef.current,
        { y: 120, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.6, ease: 'steps(12)' }
      );
    }, scrollRef);
    return () => ctx.revert();
  }, [replayKey]);

  return (
    <section aria-label="End Credits">
      <div
        className="pixel-panel pixel-panel--yellow"
        style={{
          maxWidth: 740,
          margin: '0 auto',
          textAlign: 'center',
          padding: '30px 20px',
          background: '#12121a',
        }}
      >
        <div className="pixel-heading" style={{ fontSize: 11, color: '#8CFA94', marginBottom: 18 }}>
          END CREDITS // SAMPLE SIZE: THE BIRTHDAY UPDATE
        </div>

        <div ref={scrollRef} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {BIRTHDAY_CONFIG.credits.map((entry) => (
            <div
              key={entry.role}
              style={{
                borderBottom: '2px dashed #2e2e44',
                paddingBottom: 10,
              }}
            >
              <div className="pixel-heading" style={{ fontSize: 10, color: '#9B7EDE' }}>
                {entry.role}
              </div>
              <div style={{ fontSize: 26, color: '#F5F5E7', marginTop: 4 }}>{entry.name}</div>
            </div>
          ))}

          <div style={{ marginTop: 14 }}>
            <div className="pixel-heading" style={{ fontSize: 16, color: '#FFDC70' }}>
              {BIRTHDAY_CONFIG.creditsEnding.thanks}
            </div>
            <div
              className="pixel-heading blink"
              style={{ fontSize: 12, color: '#8CFA94', marginTop: 10 }}
            >
              {BIRTHDAY_CONFIG.creditsEnding.tbc}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            className="pixel-btn pixel-btn--green"
            onClick={() => {
              retroAudio.playClick();
              onNewGamePlus();
            }}
          >
            NEW GAME+
          </button>
          <button
            type="button"
            className="pixel-btn pixel-btn--purple"
            onClick={() => {
              retroAudio.playClick();
              onLevelSelect();
            }}
          >
            LEVEL SELECT
          </button>
          <button
            type="button"
            className="pixel-btn pixel-btn--yellow"
            onClick={() => {
              retroAudio.playClick();
              setReplayKey((k) => k + 1);
            }}
          >
            REPLAY CREDITS
          </button>
        </div>
      </div>
    </section>
  );
}
