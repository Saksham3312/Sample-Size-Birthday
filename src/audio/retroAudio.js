// Original Web Audio API retro chiptune & sound effects engine.
// Music starts only after explicit user interaction.

class RetroAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.muted = false;
    this.volume = 0.45;
    this.musicTimer = null;
    this.currentTrack = null; // 'arcade' | 'rooftop' | null
    this.stepIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.02
      );
    }
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, Number(vol)));
    if (this.masterGain && this.ctx && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    }
  }

  playTone(freq, duration = 0.1, type = 'square', gainVal = 0.18, delay = 0, slideTo = null) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted || !freq) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(660, 0.05, 'square', 0.14);
    this.playTone(990, 0.05, 'square', 0.1, 0.03);
  }

  playBeep(freq = 520) {
    this.playTone(freq, 0.07, 'square', 0.12);
  }

  playType() {
    this.playTone(440 + Math.random() * 140, 0.028, 'square', 0.05);
  }

  playError() {
    this.playTone(220, 0.14, 'sawtooth', 0.22, 0, 140);
    this.playTone(155, 0.24, 'sawtooth', 0.24, 0.13, 95);
  }

  playWarning(level = 1) {
    const base = 360 + level * 60;
    this.playTone(base, 0.08, 'sawtooth', 0.18, 0);
    this.playTone(base * 1.25, 0.1, 'sawtooth', 0.18, 0.09);
  }

  playBoss() {
    const notes = [196, 185, 174.6, 146.8, 110];
    notes.forEach((n, i) => {
      this.playTone(n, 0.16, 'sawtooth', 0.24, i * 0.11);
      this.playTone(n * 0.5, 0.18, 'square', 0.2, i * 0.11);
    });
  }

  playAchievement() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.12, 'square', 0.16, i * 0.075);
    });
  }

  playJump() {
    this.playTone(260, 0.13, 'square', 0.15, 0, 620);
  }

  playCoin() {
    this.playTone(987.77, 0.07, 'square', 0.14, 0);
    this.playTone(1318.51, 0.15, 'square', 0.14, 0.065);
  }

  playHit() {
    this.playTone(180, 0.14, 'sawtooth', 0.22, 0, 75);
  }

  playFirework() {
    const base = 320 + Math.random() * 480;
    this.playTone(base, 0.12, 'triangle', 0.15, 0, base * 1.8);
    this.playTone(base * 1.5, 0.18, 'square', 0.09, 0.1, base * 0.6);
  }

  startMusic(track = 'arcade') {
    this.ensureContext();
    if (this.currentTrack === track && this.musicTimer) return;
    this.stopMusic();
    this.currentTrack = track;
    this.stepIndex = 0;

    // Original 8-bit arcade melody (C minor / pentatonic vibe)
    const arcadeLead = [
      523.25, 0, 659.25, 783.99, 659.25, 0, 587.33, 523.25,
      440.0, 0, 523.25, 659.25, 587.33, 0, 493.88, 0,
      523.25, 659.25, 783.99, 880.0, 783.99, 0, 659.25, 523.25,
      587.33, 523.25, 493.88, 392.0, 523.25, 0, 0, 0,
    ];
    const arcadeBass = [
      130.81, 130.81, 196.0, 130.81, 164.81, 164.81, 196.0, 164.81,
      110.0, 110.0, 164.81, 110.0, 146.83, 146.83, 196.0, 146.83,
      130.81, 130.81, 196.0, 130.81, 174.61, 174.61, 220.0, 174.61,
      146.83, 196.0, 123.47, 196.0, 130.81, 0, 130.81, 0,
    ];

    // Slower, warm nostalgic rooftop melody
    const rooftopLead = [
      392.0, 0, 440.0, 0, 523.25, 0, 493.88, 0,
      440.0, 0, 392.0, 0, 329.63, 0, 0, 0,
      349.23, 0, 392.0, 0, 440.0, 0, 523.25, 0,
      493.88, 0, 392.0, 0, 392.0, 0, 0, 0,
    ];
    const rooftopBass = [
      130.81, 0, 196.0, 0, 164.81, 0, 196.0, 0,
      110.0, 0, 164.81, 0, 130.81, 0, 196.0, 0,
      174.61, 0, 220.0, 0, 146.83, 0, 196.0, 0,
      196.0, 0, 123.47, 0, 130.81, 0, 0, 0,
    ];

    const intervalMs = track === 'rooftop' ? 280 : 165;

    this.musicTimer = setInterval(() => {
      if (this.muted) return;
      const lead = track === 'rooftop' ? rooftopLead : arcadeLead;
      const bass = track === 'rooftop' ? rooftopBass : arcadeBass;
      const idx = this.stepIndex % lead.length;

      if (lead[idx]) {
        this.playTone(
          lead[idx],
          track === 'rooftop' ? 0.34 : 0.13,
          track === 'rooftop' ? 'triangle' : 'square',
          track === 'rooftop' ? 0.09 : 0.065
        );
      }
      if (bass[idx]) {
        this.playTone(
          bass[idx],
          track === 'rooftop' ? 0.36 : 0.14,
          'triangle',
          track === 'rooftop' ? 0.08 : 0.075
        );
      }
      this.stepIndex += 1;
    }, intervalMs);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    this.currentTrack = null;
  }
}

export const retroAudio = new RetroAudioEngine();
