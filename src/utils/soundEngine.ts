/**
 * Precision Web Audio API Synthesizer
 * -----------------------------------
 * Zero external audio files. Off by default.
 * Produces subtle, low-volume mechanical and harmonic micro-sounds
 * for tactile UI interactions.
 */

type SoundKind = 'toggleOn' | 'click' | 'shutter' | 'chime' | 'nav' | 'agentTick';

class PrecisionSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.ensureContext();
      this.play('toggleOn', true);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  play(kind: SoundKind, force = false): void {
    if (!this.enabled && !force) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (kind) {
      case 'toggleOn':
        this.tone(ctx, 540, 810, 0.055, 'triangle', 0.07, now);
        this.tone(ctx, 810, 1080, 0.065, 'sine', 0.05, now + 0.045);
        break;

      case 'click':
        this.noiseBurst(ctx, 0.016, 2600, 0.045, now);
        this.tone(ctx, 940, 620, 0.032, 'sine', 0.045, now);
        break;

      case 'shutter':
        this.noiseBurst(ctx, 0.014, 3400, 0.04, now);
        this.tone(ctx, 1380, 920, 0.025, 'triangle', 0.038, now);
        this.noiseBurst(ctx, 0.014, 2400, 0.03, now + 0.032);
        this.tone(ctx, 880, 560, 0.028, 'sine', 0.032, now + 0.032);
        break;

      case 'chime':
        this.tone(ctx, 659.25, 659.25, 0.16, 'sine', 0.06, now);
        this.tone(ctx, 987.77, 987.77, 0.24, 'sine', 0.055, now + 0.075);
        break;

      case 'nav':
        this.tone(ctx, 360, 230, 0.045, 'triangle', 0.05, now);
        break;

      case 'agentTick': {
        const freq = 1220 + Math.random() * 440;
        this.tone(ctx, freq, freq * 0.9, 0.02, 'sine', 0.022, now);
        break;
      }
    }
  }

  private tone(
    ctx: AudioContext,
    startFreq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType,
    peakGain: number,
    startTime: number,
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  private noiseBurst(
    ctx: AudioContext,
    duration: number,
    centerFreq: number,
    peakGain: number,
    startTime: number,
  ): void {
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq, startTime);
    filter.Q.setValueAtTime(2.2, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(startTime);
    src.stop(startTime + duration + 0.01);
  }
}

export const soundEngine = new PrecisionSoundEngine();
