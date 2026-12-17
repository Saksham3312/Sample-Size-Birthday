import { useState, useEffect, useCallback } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthday';
import { retroAudio } from '../audio/retroAudio';

const STORAGE_KEY = 'sample_size_birthday_save_v1';

const DEFAULT_STATE = {
  screen: 'boot',
  unlockedAchievements: [],
  completedLevels: [],
  rainbowMode: false,
  secretOutfit: false,
  heightDlcAttempted: false,
  ragebaitCompleted: false,
  survivalCompleted: false,
  saveVersion: 2,
  newGamePlus: 0,
  muted: false,
  volume: 0.45,
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    const saved = { ...DEFAULT_STATE };
    for (const key of Object.keys(DEFAULT_STATE)) {
      if (Object.hasOwn(parsed, key)) saved[key] = parsed[key];
    }

    // In the original save format, level4 belonged to the removed stage.
    const completed = Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [];
    const unlocked = Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [];
    saved.completedLevels = ['level1', 'level2', 'level3', 'level4', 'final'].filter((id) =>
      completed.includes(id === 'level4' && parsed.saveVersion !== 2 ? 'level5' : id)
    );
    saved.unlockedAchievements = BIRTHDAY_CONFIG.achievements
      .map(({ id }) => id)
      .filter((id) => unlocked.includes(id));
    return { ...saved, saveVersion: 2, screen: 'boot' };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useGameProgress() {
  const [state, setState] = useState(loadInitialState);
  const [toastQueue, setToastQueue] = useState([]);

  useEffect(() => {
    try {
      const toSave = { ...state };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    retroAudio.setMuted(state.muted);
    retroAudio.setVolume(state.volume);
  }, [state.muted, state.volume]);

  const setScreen = useCallback((screen) => {
    setState((prev) => ({ ...prev, screen }));
  }, []);

  const unlockAchievement = useCallback((achievementId) => {
    const meta = BIRTHDAY_CONFIG.achievements.find((a) => a.id === achievementId);
    if (!meta) return;

    setState((prev) => {
      if (prev.unlockedAchievements.includes(achievementId)) return prev;
      retroAudio.playAchievement();
      setToastQueue((q) => [...q, meta]);
      return {
        ...prev,
        unlockedAchievements: [...prev.unlockedAchievements, achievementId],
      };
    });
  }, []);

  const dismissToast = useCallback((id) => {
    setToastQueue((q) => q.filter((item) => item.id !== id));
  }, []);

  const markLevelCompleted = useCallback((levelKey) => {
    setState((prev) => {
      if (prev.completedLevels.includes(levelKey)) return prev;
      return {
        ...prev,
        completedLevels: [...prev.completedLevels, levelKey],
      };
    });
  }, []);

  const setFlag = useCallback((key, value) => {
    setState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const toggleMute = useCallback(() => {
    setState((prev) => ({ ...prev, muted: !prev.muted }));
  }, []);

  const setVolume = useCallback((volume) => {
    setState((prev) => ({ ...prev, volume }));
  }, []);

  const triggerNewGamePlus = useCallback(() => {
    setState((prev) => ({
      ...prev,
      screen: 'title',
      newGamePlus: prev.newGamePlus + 1,
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    retroAudio.stopMusic();
    setToastQueue([]);
    setState({ ...DEFAULT_STATE, screen: 'boot' });
  }, []);

  return {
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
  };
}
