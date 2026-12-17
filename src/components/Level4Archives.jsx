import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { PixelIcon } from './PixelIcons';
import { retroAudio } from '../audio/retroAudio';

function PixelMemoryPlaceholder({ theme }) {
  return (
    <svg
      viewBox="0 0 160 100"
      width="100%"
      height="180"
      shapeRendering="crispEdges"
      style={{ background: '#101015', border: '3px solid #3d3d5c', display: 'block' }}
    >
      {/* Stars / grid */}
      <rect x="0" y="0" width="160" height="100" fill="#12121b" />
      <rect x="12" y="14" width="4" height="4" fill="#FFDC70" />
      <rect x="136" y="18" width="4" height="4" fill="#9B7EDE" />
      <rect x="92" y="10" width="4" height="4" fill="#8CFA94" />

      {theme === 'hardware' && (
        <>
          <rect x="44" y="28" width="72" height="44" fill="#2E6B38" />
          <rect x="64" y="38" width="32" height="24" fill="#101015" />
          <rect x="48" y="34" width="8" height="4" fill="#FFDC70" />
          <rect x="48" y="44" width="8" height="4" fill="#FFDC70" />
          <rect x="48" y="54" width="8" height="4" fill="#FFDC70" />
          <rect x="104" y="34" width="8" height="4" fill="#FFDC70" />
          <rect x="104" y="44" width="8" height="4" fill="#FFDC70" />
          <rect x="104" y="54" width="8" height="4" fill="#FFDC70" />
        </>
      )}

      {theme === 'code' && (
        <>
          <rect x="30" y="22" width="100" height="56" fill="#1C1C28" stroke="#9B7EDE" strokeWidth="3" />
          <rect x="40" y="32" width="42" height="5" fill="#8CFA94" />
          <rect x="40" y="42" width="66" height="5" fill="#FFDC70" />
          <rect x="40" y="52" width="52" height="5" fill="#9B7EDE" />
          <rect x="40" y="62" width="28" height="5" fill="#FF5555" />
        </>
      )}

      {theme === 'campus' && (
        <>
          <rect x="20" y="68" width="120" height="12" fill="#252536" />
          <rect x="36" y="36" width="28" height="32" fill="#9B7EDE" />
          <rect x="74" y="28" width="46" height="40" fill="#3d3d5c" />
          <rect x="84" y="36" width="8" height="8" fill="#FFDC70" />
          <rect x="102" y="36" width="8" height="8" fill="#FFDC70" />
        </>
      )}

      {theme === 'locked' && (
        <>
          <rect x="64" y="24" width="32" height="10" fill="#FFDC70" />
          <rect x="60" y="34" width="8" height="14" fill="#FFDC70" />
          <rect x="92" y="34" width="8" height="14" fill="#FFDC70" />
          <rect x="54" y="48" width="52" height="32" fill="#FF5555" />
          <rect x="76" y="58" width="8" height="12" fill="#101015" />
        </>
      )}

      <text
        x="80"
        y="92"
        textAnchor="middle"
        fill="#A3A3B8"
        fontFamily="VT323, monospace"
        fontSize="11"
      >
        PLACE PHOTO IN /public/memories/
      </text>
    </svg>
  );
}

export function Level4Archives({ onNext, unlockAchievement, onMarkCompleted }) {
  const [selectedId, setSelectedId] = useState(BIRTHDAY_CONFIG.archives[0].id);
  const [imgError, setImgError] = useState({});
  const reportRef = useRef(null);

  useEffect(() => {
    unlockAchievement('coop_partner');
    onMarkCompleted('level4');
  }, [unlockAchievement, onMarkCompleted]);

  useEffect(() => {
    if (!reportRef.current) return;
    gsap.fromTo(
      reportRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.3, ease: 'steps(5)' }
    );
  }, [selectedId]);

  const activeMission =
    BIRTHDAY_CONFIG.archives.find((m) => m.id === selectedId) ||
    BIRTHDAY_CONFIG.archives[0];

  return (
    <section aria-label="Level 04 Co-op Campaign Archives">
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
          <div className="pixel-heading" style={{ fontSize: 11, color: '#9B7EDE' }}>
            LEVEL 04 // CO-OP CAMPAIGN ARCHIVES
          </div>
          <h2 className="pixel-heading" style={{ fontSize: 22, color: '#FFDC70', margin: '6px 0 0' }}>
            SELECT SAVE CARTRIDGE
          </h2>
        </div>

        <button
          type="button"
          className="pixel-btn pixel-btn--green"
          onClick={() => {
            retroAudio.playClick();
            onNext();
          }}
        >
          NEXT: ACHIEVEMENTS &gt;&gt;
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 18,
          alignItems: 'start',
        }}
      >
        {/* Cartridge Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {BIRTHDAY_CONFIG.archives.map((mission) => {
            const isSelected = mission.id === selectedId;
            return (
              <button
                key={mission.id}
                type="button"
                onClick={() => {
                  retroAudio.playClick();
                  setSelectedId(mission.id);
                }}
                className="pixel-panel"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: isSelected
                    ? '#FFDC70'
                    : mission.locked
                    ? '#FF5555'
                    : '#3d3d5c',
                  background: isSelected ? '#252536' : '#1C1C28',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <PixelIcon name={mission.locked ? 'lock' : 'cartridge'} size={26} />
                <div>
                  <div className="pixel-heading" style={{ fontSize: 9, color: '#8CFA94' }}>
                    {mission.code}
                  </div>
                  <div className="pixel-heading" style={{ fontSize: 11, color: '#F5F5E7', marginTop: 4 }}>
                    {mission.name}
                  </div>
                </div>
              </button>
            );
          })}

          <div className="pixel-panel" style={{ fontSize: 19, color: '#A3A3B8', padding: 12 }}>
            Edit <code style={{ color: '#FFDC70' }}>src/config/birthday.js</code> and add photos to{' '}
            <code style={{ color: '#8CFA94' }}>public/memories/</code> to customize these slots.
          </div>
        </div>

        {/* Mission Report */}
        <div
          ref={reportRef}
          className={`pixel-panel ${activeMission.locked ? 'pixel-panel--red' : 'pixel-panel--purple'}`}
          style={{ gridColumn: 'span 1' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 12,
            }}
          >
            <span className="pixel-heading" style={{ fontSize: 12, color: '#FFDC70' }}>
              {activeMission.name}
            </span>
            <span
              className="pixel-heading"
              style={{
                fontSize: 9,
                padding: '4px 8px',
                background: activeMission.locked ? '#FF5555' : '#8CFA94',
                color: '#101015',
              }}
            >
              {activeMission.status}
            </span>
          </div>

          <div style={{ marginBottom: 14 }}>
            {activeMission.photo && !imgError[activeMission.id] ? (
              <img
                src={activeMission.photo}
                alt={activeMission.name}
                onError={() => setImgError((e) => ({ ...e, [activeMission.id]: true }))}
                style={{
                  width: '100%',
                  maxHeight: 240,
                  objectFit: 'cover',
                  border: '3px solid #3d3d5c',
                  display: 'block',
                }}
              />
            ) : (
              <PixelMemoryPlaceholder theme={activeMission.placeholderTheme} />
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <div className="pixel-heading" style={{ fontSize: 10, color: '#8CFA94' }}>
                MISSION BRIEF
              </div>
              <div style={{ fontSize: 21 }}>{activeMission.description}</div>
            </div>
            <div>
              <div className="pixel-heading" style={{ fontSize: 10, color: '#FFDC70' }}>
                FUNNY INCIDENTS
              </div>
              <div style={{ fontSize: 21 }}>{activeMission.funnyIncidents}</div>
            </div>
            <div>
              <div className="pixel-heading" style={{ fontSize: 10, color: '#FF5555' }}>
                DEVELOPMENT STRUGGLES
              </div>
              <div style={{ fontSize: 21 }}>{activeMission.developmentStruggles}</div>
            </div>
            <div>
              <div className="pixel-heading" style={{ fontSize: 10, color: '#9B7EDE' }}>
                SHARED ACCOMPLISHMENTS
              </div>
              <div style={{ fontSize: 21 }}>{activeMission.sharedAccomplishments}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
