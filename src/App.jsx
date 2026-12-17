import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { useGameProgress } from './state/useGameProgress';
import { retroAudio } from './audio/retroAudio';
import { PixelIcon } from './components/PixelIcons';
import { BootSequence } from './components/BootSequence';
import { TitleScreen } from './components/TitleScreen';
import { Level1CharacterSelect } from './components/Level1CharacterSelect';
import { Level2Ragebait } from './components/Level2Ragebait';
import { Level4Archives } from './components/Level4Archives';
import { Level5Achievements } from './components/Level5Achievements';
import { FinalLevelPlayer2 } from './components/FinalLevelPlayer2';
import { EndCredits } from './components/EndCredits';
import { AchievementToasts } from './components/AchievementToasts';
import { DevConsoleModal } from './components/DevConsoleModal';

const Level3EngineeringSurvival = lazy(() =>
  import('./components/Level3EngineeringSurvival')
);

const NAV_LEVELS = [
  { id: 'title', label: 'TITLE' },
  { id: 'level1', label: '01: PROFILE' },
  { id: 'level2', label: '02: RAGEBAIT' },
  { id: 'level3', label: '03: SURVIVAL' },
  { id: 'level4', label: '04: ARCHIVES' },
  { id: 'level5', label: '05: TROPHIES' },
  { id: 'final', label: '06: PLAYER 2' },
  { id: 'credits', label: 'CREDITS' },
];

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export default function App() {
  const {
    state,
    toastQueue,
    setScreen,
    unlockAchievement,
    dismissToast,
    markLevelCompleted,
    setFlag,
    toggleMute,
    setVolume,
    triggerNewGamePlus,
    resetAllProgress,
  } = useGameProgress();

  const [consoleOpen, setConsoleOpen] = useState(false);
  const [pokeBanner, setPokeBanner] = useState('');
  const pokeCountRef = useRef(0);
  const konamiIdxRef = useRef(0);

  // Global keyboard shortcuts: Konami Code & `~` Dev Console
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        setConsoleOpen((o) => !o);
        return;
      }

      const expected = KONAMI[konamiIdxRef.current];
      if (e.key.toLowerCase() === expected.toLowerCase()) {
        konamiIdxRef.current += 1;
        if (konamiIdxRef.current === KONAMI.length) {
          konamiIdxRef.current = 0;
          retroAudio.playAchievement();
          setFlag('rainbowMode', !state.rainbowMode);
          setPokeBanner('KONAMI CODE ACTIVATED: RAINBOW MODE TOGGLED!');
          setTimeout(() => setPokeBanner(''), 3200);
        }
      } else {
        konamiIdxRef.current = 0;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setFlag, state.rainbowMode]);

  const handleSpritePoke = useCallback(() => {
    pokeCountRef.current += 1;
    const count = pokeCountRef.current;
    if (count >= 5) {
      retroAudio.playWarning(2);
      setPokeBanner('OM: "STOP CLICKING ME BRO, I\'M NOT A BUTTON!!"');
      pokeCountRef.current = 0;
      setTimeout(() => setPokeBanner(''), 2800);
    } else {
      retroAudio.playBeep(420 + count * 70);
    }
  }, []);

  const navigateTo = (screenId) => {
    retroAudio.playClick();
    if (screenId !== 'boot') {
      retroAudio.startMusic(screenId === 'final' ? 'rooftop' : 'arcade');
    }
    setScreen(screenId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`arcade-shell ${state.rainbowMode ? 'rainbow-mode' : ''}`}>
      <div className="crt-overlay" aria-hidden="true" />

      {state.screen !== 'boot' && (
        <header className="arcade-topbar">
          <nav className="arcade-nav-pills" aria-label="Level Select">
            {NAV_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                className={`arcade-nav-pill ${state.screen === lvl.id ? 'active' : ''}`}
                onClick={() => navigateTo(lvl.id)}
              >
                {lvl.label}
              </button>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="pixel-btn pixel-btn--sm"
              onClick={() => {
                retroAudio.playClick();
                toggleMute();
              }}
              aria-label={state.muted ? 'Unmute audio' : 'Mute audio'}
            >
              <PixelIcon name={state.muted ? 'speaker-off' : 'speaker-on'} size={14} />
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={state.volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Master volume"
              style={{ width: 74, accentColor: '#8CFA94' }}
            />

            <button
              type="button"
              className="pixel-btn pixel-btn--sm pixel-btn--purple"
              onClick={() => {
                retroAudio.playClick();
                setConsoleOpen(true);
              }}
              title="Open Dev Console (~)"
            >
              <PixelIcon name="terminal" size={14} />
              DEV
            </button>
          </div>
        </header>
      )}

      {pokeBanner && (
        <div
          role="status"
          className="pixel-heading"
          style={{
            background: '#FF5555',
            color: '#101015',
            textAlign: 'center',
            padding: '10px 14px',
            fontSize: 11,
            borderBottom: '3px solid #FFDC70',
          }}
        >
          {pokeBanner}
        </div>
      )}

      {state.screen === 'boot' && (
        <BootSequence onComplete={() => setScreen('title')} />
      )}

      {state.screen === 'title' && (
        <TitleScreen
          onStart={() => navigateTo('level1')}
          onOpenLevelSelect={() => navigateTo('level1')}
          muted={state.muted}
          onToggleMute={toggleMute}
          secretOutfit={state.secretOutfit}
          rainbowMode={state.rainbowMode}
          onSpriteClick={handleSpritePoke}
          newGamePlus={state.newGamePlus}
        />
      )}

      {state.screen !== 'boot' && state.screen !== 'title' && (
        <main className="arcade-main">
          {state.screen === 'level1' && (
            <Level1CharacterSelect
              onNext={() => navigateTo('level2')}
              unlockAchievement={unlockAchievement}
              onMarkCompleted={markLevelCompleted}
              secretOutfit={state.secretOutfit}
              rainbowMode={state.rainbowMode}
              onSpriteClick={handleSpritePoke}
            />
          )}

          {state.screen === 'level2' && (
            <Level2Ragebait
              onNext={() => navigateTo('level3')}
              unlockAchievement={unlockAchievement}
              onMarkCompleted={markLevelCompleted}
              secretOutfit={state.secretOutfit}
              rainbowMode={state.rainbowMode}
              onSpriteClick={handleSpritePoke}
            />
          )}

          {state.screen === 'level3' && (
            <Suspense
              fallback={
                <div className="pixel-panel pixel-panel--green" style={{ textAlign: 'center', padding: 40 }}>
                  <div className="pixel-heading" style={{ fontSize: 14, color: '#8CFA94' }}>
                    LOADING PHASER ENGINE...
                  </div>
                </div>
              }
            >
              <Level3EngineeringSurvival
                onNext={() => navigateTo('level4')}
                unlockAchievement={unlockAchievement}
                onMarkCompleted={markLevelCompleted}
              />
            </Suspense>
          )}

          {state.screen === 'level4' && (
            <Level4Archives
              onNext={() => navigateTo('level5')}
              unlockAchievement={unlockAchievement}
              onMarkCompleted={markLevelCompleted}
            />
          )}

          {state.screen === 'level5' && (
            <Level5Achievements
              unlockedIds={state.unlockedAchievements}
              onNext={() => navigateTo('final')}
            />
          )}

          {state.screen === 'final' && (
            <FinalLevelPlayer2
              onNext={() => navigateTo('credits')}
              unlockAchievement={unlockAchievement}
              onMarkCompleted={markLevelCompleted}
              secretOutfit={state.secretOutfit}
            />
          )}

          {state.screen === 'credits' && (
            <EndCredits
              onNewGamePlus={triggerNewGamePlus}
              onLevelSelect={() => navigateTo('level1')}
            />
          )}
        </main>
      )}

      <AchievementToasts queue={toastQueue} onDismiss={dismissToast} />

      <DevConsoleModal
        isOpen={consoleOpen}
        onClose={() => setConsoleOpen(false)}
        secretOutfit={state.secretOutfit}
        onUnlockOutfit={() => setFlag('secretOutfit', true)}
        rainbowMode={state.rainbowMode}
        onToggleRainbow={() => setFlag('rainbowMode', !state.rainbowMode)}
        onResetAll={resetAllProgress}
      />
    </div>
  );
}
