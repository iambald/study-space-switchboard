// One reusable audio context; short, quiet tones without audio downloads.
class UISounds {
  constructor() {
    this.enabled = true;
    this.volume = 0.4;
    this.context = null;
    this.lastHover = -Infinity;
  }
  unlock() {
    if (!this.enabled || this.volume <= 0) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!this.context) this.context = new Audio();
      if (this.context.state === 'suspended') this.context.resume().catch(() => {});
    } catch { /* Audio may be unavailable on managed devices. */ }
  }
  play(kind) {
    const ctx = this.context;
    if (!this.enabled || this.volume <= 0 || !ctx || ctx.state !== 'running' || document.hidden) return;
    const now = ctx.currentTime;
    if (kind === 'hover' && now - this.lastHover < 0.09) return;
    if (kind === 'hover') this.lastHover = now;
    try {
      const tone = ctx.createOscillator();
      const gain = ctx.createGain();
      const duration = kind === 'hover' ? 0.035 : 0.055;
      tone.type = 'sine';
      tone.frequency.setValueAtTime(kind === 'hover' ? 640 : 420, now);
      tone.frequency.exponentialRampToValueAtTime(kind === 'hover' ? 480 : 260, now + duration);
      gain.gain.setValueAtTime(this.volume * (kind === 'hover' ? 0.045 : 0.09), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      tone.connect(gain);
      gain.connect(ctx.destination);
      tone.onended = () => { tone.disconnect(); gain.disconnect(); };
      tone.start(now);
      tone.stop(now + duration);
    } catch { /* Sound must never interrupt navigation. */ }
  }
}