import React from 'react';

/**
 * Original pixel-art sprite for Om ("Sample Size").
 * Compact proportions (shorter legs/torso), expressive brows/mouth, optional secret outfit & boss aura.
 */
export function OmSprite({
  mood = 'idle', // 'idle' | 'annoyed' | 'angry' | 'furious' | 'boss' | 'happy'
  size = 140,
  secretOutfit = false,
  rainbow = false,
  onClick,
  title,
}) {
  const isBoss = mood === 'boss';
  const isFurious = mood === 'furious' || isBoss;
  const isAngry = mood === 'angry' || isFurious;
  const isAnnoyed = mood === 'annoyed';

  const skin = isBoss ? '#FF8888' : isFurious ? '#F7B09E' : '#E8B89A';
  const shirt = secretOutfit ? '#FFDC70' : isBoss ? '#FF5555' : '#8CFA94';
  const shirtTrim = secretOutfit ? '#9B7EDE' : isBoss ? '#FFDC70' : '#2E6B38';
  const pants = secretOutfit ? '#101015' : '#2C3554';

  const animClass = isBoss
    ? 'shake-heavy'
    : isFurious
    ? 'shake-light'
    : '';

  return (
    <div
      onClick={onClick}
      title={title}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick(e);
              }
            }
          : undefined
      }
      className={`${animClass} ${rainbow ? 'rainbow-mode' : ''}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: onClick ? 'pointer' : 'default',
        userSelect: 'none',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        shapeRendering="crispEdges"
        style={{
          filter: isBoss
            ? 'drop-shadow(0 0 10px #FF5555)'
            : secretOutfit
            ? 'drop-shadow(0 0 6px #FFDC70)'
            : 'none',
        }}
      >
        {/* Boss / Rage Aura */}
        {isBoss && (
          <>
            <rect x="4" y="1" width="2" height="2" fill="#FF5555" />
            <rect x="18" y="1" width="2" height="2" fill="#FF5555" />
            <rect x="2" y="6" width="2" height="4" fill="#FFDC70" />
            <rect x="20" y="6" width="2" height="4" fill="#FFDC70" />
          </>
        )}

        {/* Hair */}
        <rect x="7" y="4" width="10" height="2" fill="#181822" />
        <rect x="6" y="5" width="12" height="2" fill="#181822" />
        {isBoss && <rect x="9" y="2" width="6" height="2" fill="#FFDC70" />}

        {/* Head */}
        <rect x="7" y="7" width="10" height="6" fill={skin} />

        {/* Secret Outfit Visor */}
        {secretOutfit ? (
          <>
            <rect x="8" y="8" width="8" height="2" fill="#9B7EDE" />
            <rect x="9" y="8" width="2" height="1" fill="#8CFA94" />
            <rect x="13" y="8" width="2" height="1" fill="#8CFA94" />
          </>
        ) : (
          <>
            {/* Eyes */}
            <rect
              x="9"
              y="9"
              width="2"
              height="2"
              fill={isBoss ? '#FFDC70' : '#101015'}
            />
            <rect
              x="13"
              y="9"
              width="2"
              height="2"
              fill={isBoss ? '#FFDC70' : '#101015'}
            />
            {/* Eyebrows based on mood */}
            {isAngry && (
              <>
                <rect x="8" y="8" width="2" height="1" fill="#181822" />
                <rect x="10" y="9" width="1" height="1" fill="#181822" />
                <rect x="14" y="8" width="2" height="1" fill="#181822" />
                <rect x="13" y="9" width="1" height="1" fill="#181822" />
              </>
            )}
            {isAnnoyed && (
              <>
                <rect x="8" y="8" width="3" height="1" fill="#181822" />
                <rect x="13" y="8" width="3" height="1" fill="#181822" />
              </>
            )}
          </>
        )}

        {/* Mouth */}
        {mood === 'happy' && (
          <rect x="10" y="11" width="4" height="1" fill="#101015" />
        )}
        {mood === 'idle' && (
          <rect x="11" y="11" width="2" height="1" fill="#101015" />
        )}
        {isAnnoyed && <rect x="10" y="11" width="4" height="1" fill="#101015" />}
        {isAngry && !isFurious && (
          <rect x="10" y="11" width="4" height="1" fill="#9B1B1B" />
        )}
        {isFurious && (
          <>
            <rect x="9" y="11" width="6" height="2" fill="#101015" />
            <rect x="10" y="11" width="4" height="1" fill="#F5F5E7" />
          </>
        )}

        {/* Compact Torso (short king hitbox!) */}
        <rect x="7" y="13" width="10" height="5" fill={shirt} />
        <rect x="9" y="14" width="6" height="3" fill={shirtTrim} />

        {/* Arms */}
        <rect
          x="5"
          y={isFurious ? 12 : 13}
          width="2"
          height="4"
          fill={skin}
        />
        <rect
          x="17"
          y={isFurious ? 12 : 13}
          width="2"
          height="4"
          fill={skin}
        />

        {/* Short Legs */}
        <rect x="8" y="18" width="3" height="3" fill={pants} />
        <rect x="13" y="18" width="3" height="3" fill={pants} />

        {/* Sneakers */}
        <rect x="7" y="21" width="4" height="2" fill="#F5F5E7" />
        <rect x="13" y="21" width="4" height="2" fill="#F5F5E7" />
      </svg>
    </div>
  );
}

/**
 * Player 2 (Saksham) sitting sprite for the rooftop finale.
 */
export function Player2Sprite({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" shapeRendering="crispEdges">
      {/* Hair */}
      <rect x="7" y="2" width="10" height="2" fill="#181822" />
      <rect x="6" y="4" width="12" height="2" fill="#181822" />
      {/* Head */}
      <rect x="7" y="6" width="10" height="6" fill="#DFAD8C" />
      <rect x="9" y="8" width="2" height="2" fill="#101015" />
      <rect x="13" y="8" width="2" height="2" fill="#101015" />
      <rect x="10" y="10" width="4" height="1" fill="#101015" />
      {/* Hoodie */}
      <rect x="6" y="12" width="12" height="7" fill="#9B7EDE" />
      <rect x="9" y="13" width="6" height="4" fill="#6F54B0" />
      {/* Legs */}
      <rect x="7" y="19" width="4" height="3" fill="#22283A" />
      <rect x="13" y="19" width="4" height="3" fill="#22283A" />
      <rect x="7" y="22" width="4" height="2" fill="#FFDC70" />
      <rect x="13" y="22" width="4" height="2" fill="#FFDC70" />
    </svg>
  );
}
