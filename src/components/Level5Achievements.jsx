import React from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { PixelIcon } from './PixelIcons';
import { retroAudio } from '../audio/retroAudio';

export function Level5Achievements({ unlockedIds, onNext }) {
  const total = BIRTHDAY_CONFIG.achievements.length;
  const unlockedCount = unlockedIds.length;

  return (
    <section aria-label="Level 05 Achievement Room">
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
          <div className="pixel-heading" style={{ fontSize: 11, color: '#FFDC70' }}>
            LEVEL 05 // ACHIEVEMENT ROOM
          </div>
          <h2 className="pixel-heading" style={{ fontSize: 22, color: '#8CFA94', margin: '6px 0 0' }}>
            TROPHY GALLERY ({unlockedCount}/{total})
          </h2>
        </div>

        <button
          type="button"
          className="pixel-btn pixel-btn--yellow"
          onClick={() => {
            retroAudio.playClick();
            onNext();
          }}
        >
          FINAL LEVEL: PLAYER 2 &gt;&gt;
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 14,
        }}
      >
        {BIRTHDAY_CONFIG.achievements.map((ach) => {
          const unlocked = unlockedIds.includes(ach.id);
          return (
            <div
              key={ach.id}
              className={`pixel-panel ${unlocked ? 'pixel-panel--yellow' : ''}`}
              style={{
                opacity: unlocked ? 1 : 0.62,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 14,
                background: unlocked ? '#222234' : '#161620',
              }}
            >
              <div
                style={{
                  padding: 8,
                  background: '#101015',
                  border: `2px solid ${unlocked ? '#FFDC70' : '#3d3d5c'}`,
                }}
              >
                <PixelIcon name={ach.icon} size={32} />
              </div>

              <div style={{ flex: 1 }}>
                <div
                  className="pixel-heading"
                  style={{
                    fontSize: 11,
                    color: unlocked ? '#FFDC70' : '#A3A3B8',
                  }}
                >
                  {ach.title}
                </div>
                <div style={{ fontSize: 20, marginTop: 6, color: '#F5F5E7' }}>
                  {ach.secret && !unlocked
                    ? 'SECRET ACHIEVEMENT — Try installing the Height DLC.'
                    : ach.description}
                </div>
                <div
                  className="pixel-heading"
                  style={{
                    fontSize: 9,
                    marginTop: 8,
                    color: unlocked ? '#8CFA94' : '#FF5555',
                  }}
                >
                  {unlocked ? 'UNLOCKED' : 'LOCKED'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
