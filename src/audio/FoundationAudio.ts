/**
 * Procedural D-Phrygian Web Audio Engine ("THE FOUNDATION")
 * Zero external audio assets — pure Web Audio API synthesis:
 * - Cathedral sub-drone (D1/D2 + fifth shimmer pad + scroll-linked 24dB LPF)
 * - Procedural 3.2s algorithmic dark hall convolution reverb IR
 * - True sidechain auto-ducking (-7dB) during impact slashes & monolith bells
 * - Quantized D-Phrygian micro-SFX (hover ticks, cipher decode, lock clicks, dither scan)
 * - Live AnalyserNode driving the 5-bar Cinema Header FFT meter
 */

export type AudioThemeVariant = 'foundation' | 'cybernetic';

const D_PHRYGIAN_UPPER = [587.33, 622.25, 698.46, 783.99, 880.0, 932.33, 1046.5, 1174.66];

const OST_SOURCE_BY_THEME: Record<AudioThemeVariant, { src: string; defaultDuration: number }> = {
  foundation: { src: '/assets/audio/the-foundation-ost.mp3', defaultDuration: 187.9 },
  cybernetic: { src: '/assets/audio/ensemble-signal-prelink.mp3', defaultDuration: 0 },
};

class FoundationAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private droneDuckGain: GainNode | null = null;
  private droneBusGain: GainNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBins: Uint8Array<ArrayBuffer> | null = null;
  private waveShaperCurve: Float32Array<ArrayBuffer> | null = null;

  private ostEl: HTMLAudioElement | null = null;
  private ostSrc = OST_SOURCE_BY_THEME.foundation.src;
  private ostPlaying = false;
  private ostUserPaused = false;
  private ostVolume = 0.72;
  private ostDuration = OST_SOURCE_BY_THEME.foundation.defaultDuration;
  private ostTime = 0;
  private ostLastSec = -1;
  private ostSubscribers = new Set<() => void>();

  private enabled = false;
  private droneStarted = false;
  private lastHoverAt = 0;
  private lastCipherAt = 0;
  private cipherCursor = 0;
  private visibilityBound = false;
  private unlockHandler: (() => void) | null = null;

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getSfxBus(): { ctx: AudioContext; sfxGain: GainNode; reverb: ConvolverNode | null } | null {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running' || !this.sfxGain) {
      return null;
    }
    return { ctx: this.ctx, sfxGain: this.sfxGain, reverb: this.reverbNode };
  }

  private notifyOst(): void {
    this.ostSubscribers.forEach((cb) => {
      try {
        cb();
      } catch {
        // ignore subscriber errors
      }
    });
  }

  private ensureOstElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (this.ostEl) return this.ostEl;

    const el = new Audio(this.ostSrc);
    el.loop = true;
    el.preload = 'auto';
    el.volume = this.ostVolume;

    el.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(el.duration) && el.duration > 0) {
        this.ostDuration = el.duration;
        this.notifyOst();
      }
    });
    el.addEventListener('timeupdate', () => {
      this.ostTime = el.currentTime || 0;
      const wholeSec = Math.floor(this.ostTime);
      if (wholeSec !== this.ostLastSec) {
        this.ostLastSec = wholeSec;
        this.notifyOst();
      }
    });
    el.addEventListener('play', () => {
      this.ostPlaying = true;
      this.syncDroneBalance();
      this.notifyOst();
    });
    el.addEventListener('pause', () => {
      this.ostPlaying = false;
      this.syncDroneBalance();
      this.notifyOst();
    });

    this.ostEl = el;
    return el;
  }

  private syncNativeOstVolume(): void {
    if (!this.ostEl) return;
    const silent = typeof document !== 'undefined' && document.hidden;
    this.ostEl.volume = !this.enabled || silent ? 0 : this.ostVolume;
  }

  private syncDroneBalance(): void {
    if (!this.ctx || !this.droneBusGain) return;
    const now = this.ctx.currentTime;
    const target = this.ostPlaying ? 0.0001 : 0.14;
    this.droneBusGain.gain.cancelScheduledValues(now);
    this.droneBusGain.gain.setTargetAtTime(target, now, 0.25);
  }

  private bindUnlockListeners(): void {
    if (typeof window === 'undefined' || this.unlockHandler) return;
    const onUnlock = () => {
      if (!this.enabled) {
        this.unbindUnlockListeners();
        return;
      }
      // Call el.play() synchronously in user gesture so iOS/Android Safari never rejects async autoplay
      if (!this.ostUserPaused && this.ostEl && this.ostEl.paused) {
        this.syncNativeOstVolume();
        void this.ostEl.play().catch(() => {});
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx
          .resume()
          .then(() => {
            if (this.ctx?.state === 'running' && (!this.ostEl?.paused || this.ostUserPaused)) {
              this.unbindUnlockListeners();
            }
          })
          .catch(() => {});
      } else if (!this.ostEl?.paused || this.ostUserPaused) {
        this.unbindUnlockListeners();
      }
    };
    this.unlockHandler = onUnlock;
    window.addEventListener('pointerdown', onUnlock, { capture: true, passive: true });
    window.addEventListener('keydown', onUnlock, { capture: true, passive: true });
    window.addEventListener('touchstart', onUnlock, { capture: true, passive: true });
    window.addEventListener('click', onUnlock, { capture: true, passive: true });
  }

  private unbindUnlockListeners(): void {
    if (typeof window === 'undefined' || !this.unlockHandler) return;
    const handler = this.unlockHandler;
    this.unlockHandler = null;
    window.removeEventListener('pointerdown', handler, { capture: true });
    window.removeEventListener('keydown', handler, { capture: true });
    window.removeEventListener('touchstart', handler, { capture: true });
    window.removeEventListener('click', handler, { capture: true });
  }

  private createDarkReverbIR(ctx: AudioContext, seconds = 3.2): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const buffer = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const progress = i / length;
        const decay = Math.pow(1 - progress, 2.8);
        const white = Math.random() * 2 - 1;
        // Dark cathedral damping low-pass inside IR generation
        lp = lp * 0.84 + white * 0.16;
        data[i] = lp * decay * 0.65;
      }
    }
    return buffer;
  }

  private createDistortionCurve(amount = 42): Float32Array<ArrayBuffer> {
    const n = 256;
    const curve = new Float32Array(new ArrayBuffer(n * 4));
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 5;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.18;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 64;
    analyser.smoothingTimeConstant = 0.78;
    this.analyser = analyser;
    this.freqBins = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));

    const reverb = ctx.createConvolver();
    reverb.buffer = this.createDarkReverbIR(ctx, 3.1);
    const reverbWet = ctx.createGain();
    reverbWet.gain.value = 0.32;

    const sfxGain = ctx.createGain();
    sfxGain.gain.value = 0.72;

    const droneDuck = ctx.createGain();
    droneDuck.gain.value = 1.0;

    // Routing graph
    sfxGain.connect(masterGain);
    sfxGain.connect(reverb);
    droneDuck.connect(masterGain);
    droneDuck.connect(reverb);
    reverb.connect(reverbWet);
    reverbWet.connect(masterGain);

    masterGain.connect(compressor);
    compressor.connect(analyser);
    analyser.connect(ctx.destination);

    this.masterGain = masterGain;
    this.sfxGain = sfxGain;
    this.droneDuckGain = droneDuck;
    this.reverbNode = reverb;
    this.waveShaperCurve = this.createDistortionCurve(48);

    if (!this.visibilityBound) {
      this.visibilityBound = true;
      document.addEventListener('visibilitychange', () => {
        this.syncNativeOstVolume();
        if (!this.ctx || !this.masterGain || !this.enabled) return;
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(document.hidden ? 0.0001 : 0.78, now, 0.14);
      });
    }

    return ctx;
  }

  private startCathedralDrone(ctx: AudioContext) {
    if (this.droneStarted || !this.droneDuckGain) return;
    this.droneStarted = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 210;
    filter.Q.value = 1.8;
    this.droneFilter = filter;

    const droneBus = ctx.createGain();
    droneBus.gain.value = this.ostPlaying ? 0.02 : 0.14;
    this.droneBusGain = droneBus;
    filter.connect(droneBus);
    droneBus.connect(this.droneDuckGain);

    // Slow atmospheric breathing LFO on cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.07;
    lfoGain.gain.value = 65;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // D1 sub + D2 dark triangle + A2/E3 cold fifth shimmer
    const voices: Array<{ type: OscillatorType; freq: number; detune: number; gain: number }> = [
      { type: 'sine', freq: 36.71, detune: -2, gain: 0.55 },
      { type: 'triangle', freq: 73.42, detune: 3, gain: 0.28 },
      { type: 'sawtooth', freq: 110.0, detune: -5, gain: 0.09 },
      { type: 'sawtooth', freq: 164.81, detune: 5, gain: 0.055 },
    ];

    for (const v of voices) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = v.type;
      osc.frequency.value = v.freq;
      osc.detune.value = v.detune;
      g.gain.value = v.gain;
      osc.connect(g);
      g.connect(filter);
      osc.start();
    }
  }

  public async enable(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    this.enabled = true;
    this.startCathedralDrone(ctx);
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(document.hidden ? 0.0001 : 0.78, now, 0.22);

    if (ctx.state === 'suspended') {
      this.bindUnlockListeners();
      await Promise.race([
        ctx
          .resume()
          .then(() => {
            if (this.ctx?.state === 'running') {
              this.unbindUnlockListeners();
              if (!this.ostUserPaused) void this.playOst(false);
            }
          })
          .catch(() => {}),
        new Promise<void>((resolve) => window.setTimeout(resolve, 40)),
      ]);
    } else {
      this.unbindUnlockListeners();
      if (!this.ostUserPaused) void this.playOst(false);
    }
    return true;
  }

  public disable(): void {
    this.enabled = false;
    this.unbindUnlockListeners();
    if (this.ostEl && !this.ostEl.paused) {
      this.ostEl.pause();
    }
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.14);
  }

  public async toggle(): Promise<boolean> {
    if (this.enabled) {
      this.disable();
      return false;
    }
    return this.enable();
  }

  public updateScroll(progress: number): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running' || !this.droneFilter) return;
    const targetCutoff = 190 + Math.min(1, Math.max(0, progress)) * 310;
    this.droneFilter.frequency.setTargetAtTime(targetCutoff, this.ctx.currentTime, 0.25);
  }

  private duckDrone(depth = 0.42, holdSec = 0.18): void {
    if (!this.ctx || !this.droneDuckGain) return;
    const now = this.ctx.currentTime;
    this.droneDuckGain.gain.cancelScheduledValues(now);
    this.droneDuckGain.gain.setValueAtTime(this.droneDuckGain.gain.value, now);
    this.droneDuckGain.gain.linearRampToValueAtTime(depth, now + 0.03);
    this.droneDuckGain.gain.exponentialRampToValueAtTime(1.0, now + holdSec + 0.34);
  }

  /** Ultra-crisp tactical hover telemetry chirp (throttled 45ms) */
  public hoverTick(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 45) return;
    this.lastHoverAt = nowMs;

    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1760, t);
    osc.frequency.exponentialRampToValueAtTime(2640, t + 0.022);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.055, t + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(t);
    osc.stop(t + 0.03);
  }

  /** Quantized D-Phrygian micro tick during cipher scramble decode */
  public cipherStep(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const nowMs = performance.now();
    if (nowMs - this.lastCipherAt < 34) return;
    this.lastCipherAt = nowMs;

    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime;
    const freq = D_PHRYGIAN_UPPER[this.cipherCursor % D_PHRYGIAN_UPPER.length];
    this.cipherCursor++;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.028, t + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(t);
    osc.stop(t + 0.022);
  }

  /** Mechanical lock click for buttons & category filters */
  public clickLock(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime;

    // Metallic high transient
    const hi = ctx.createOscillator();
    const hiG = ctx.createGain();
    hi.type = 'square';
    hi.frequency.setValueAtTime(3100, t);
    hi.frequency.exponentialRampToValueAtTime(920, t + 0.018);
    hiG.gain.setValueAtTime(0.06, t);
    hiG.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
    hi.connect(hiG);
    hiG.connect(sfxGain);
    hi.start(t);
    hi.stop(t + 0.025);

    // Tight low latch thud
    const lo = ctx.createOscillator();
    const loG = ctx.createGain();
    lo.type = 'sine';
    lo.frequency.setValueAtTime(148, t);
    lo.frequency.exponentialRampToValueAtTime(48, t + 0.085);
    loG.gain.setValueAtTime(0.24, t);
    loG.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
    lo.connect(loG);
    loG.connect(sfxGain);
    lo.start(t);
    lo.stop(t + 0.1);
  }

  /** Frame 05/11 Impact Cut: Sub-drop + WaveShaper metallic shear + auto-duck */
  public impactSlash(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime;
    this.duckDrone(0.36, 0.24);

    // 1. Sub drop punch (115Hz -> 32Hz)
    const sub = ctx.createOscillator();
    const subG = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(118, t);
    sub.frequency.exponentialRampToValueAtTime(32, t + 0.22);
    subG.gain.setValueAtTime(0.42, t);
    subG.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    sub.connect(subG);
    subG.connect(sfxGain);
    sub.start(t);
    sub.stop(t + 0.28);

    // 2. Metallic bit-crushed noise shear
    const len = Math.floor(ctx.sampleRate * 0.15);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.3);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(4200, t);
    bp.frequency.exponentialRampToValueAtTime(580, t + 0.13);
    bp.Q.value = 3.2;

    const shaper = ctx.createWaveShaper();
    if (this.waveShaperCurve) shaper.curve = this.waveShaperCurve;

    const nG = ctx.createGain();
    nG.gain.setValueAtTime(0.18, t);
    nG.gain.exponentialRampToValueAtTime(0.0001, t + 0.145);

    noise.connect(bp);
    bp.connect(shaper);
    shaper.connect(nG);
    nG.connect(sfxGain);
    noise.start(t);
  }

  /** Shared filtered white-noise sweep helper for mechanical/digital slide transients */
  private playNoiseSweep(
    startFreq: number,
    endFreq: number,
    duration: number,
    peakGain: number,
    q = 2.6,
    withShaper = false,
    startOffset = 0
  ): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime + startOffset;

    const len = Math.max(64, Math.floor(ctx.sampleRate * duration));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.15);
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(Math.max(40, startFreq), t);
    bp.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t + Math.max(0.02, duration * 0.92));
    bp.Q.value = q;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(peakGain, t + Math.min(0.008, duration * 0.12));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    src.connect(bp);
    if (withShaper && this.waveShaperCurve) {
      const shaper = ctx.createWaveShaper();
      shaper.curve = this.waveShaperCurve;
      bp.connect(shaper);
      shaper.connect(gain);
    } else {
      bp.connect(gain);
    }
    gain.connect(sfxGain);
    src.start(t);
  }

  /** Mobile drawer glitch-unfold + 5-row staggered data cascade SFX tuned to active theme */
  public drawerOpen(theme: AudioThemeVariant = 'foundation'): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime;
    const cyber = theme === 'cybernetic';

    // 1. High optic trigger chirp (matches button glitch spark)
    const spark = ctx.createOscillator();
    const sparkG = ctx.createGain();
    spark.type = 'triangle';
    spark.frequency.setValueAtTime(cyber ? 5800 : 5000, t);
    spark.frequency.exponentialRampToValueAtTime(cyber ? 1650 : 1280, t + 0.022);
    sparkG.gain.setValueAtTime(0.075, t);
    sparkG.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
    spark.connect(sparkG);
    sparkG.connect(sfxGain);
    spark.start(t);
    spark.stop(t + 0.03);

    // 2. Tight mechanical chassis latch
    const sub = ctx.createOscillator();
    const subG = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(cyber ? 172 : 148, t);
    sub.frequency.exponentialRampToValueAtTime(cyber ? 62 : 50, t + 0.085);
    subG.gain.setValueAtTime(0.18, t);
    subG.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
    sub.connect(subG);
    subG.connect(sfxGain);
    sub.start(t);
    sub.stop(t + 0.1);

    // 3. Digital horizontal slice slide-in sweep
    this.playNoiseSweep(cyber ? 5200 : 4600, cyber ? 1250 : 980, 0.17, 0.13, cyber ? 3.0 : 2.4, true, 0.01);

    // 4. Rapid 5-row cascade relay ticks (Foundation D-Phrygian darkness vs Enfield cybernetic telemetry shimmer)
    const rowFreqs = cyber
      ? [1318.51, 1479.98, 1760.0, 1975.53, 2349.32]
      : [1174.66, 1244.51, 1396.91, 1567.98, 1760.0];
    rowFreqs.forEach((freq, i) => {
      const start = t + 0.042 * (i + 1);
      const tick = ctx.createOscillator();
      const tickG = ctx.createGain();
      tick.type = 'triangle';
      tick.frequency.setValueAtTime(freq, start);
      tick.frequency.exponentialRampToValueAtTime(freq * 1.18, start + 0.014);
      tickG.gain.setValueAtTime(0.0001, start);
      tickG.gain.linearRampToValueAtTime(0.036, start + 0.002);
      tickG.gain.exponentialRampToValueAtTime(0.0001, start + 0.018);
      tick.connect(tickG);
      tickG.connect(sfxGain);
      tick.start(start);
      tick.stop(start + 0.022);
    });
  }

  /** Mobile drawer row selection tactile double-latch + cobalt confirm sweep SFX */
  public drawerRowSelect(index: number, theme: AudioThemeVariant = 'foundation'): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, sfxGain, reverb } = bus;
    const t = ctx.currentTime;
    const cyber = theme === 'cybernetic';

    // 1. Tactile micro switch click + low latch
    const click = ctx.createOscillator();
    const clickG = ctx.createGain();
    click.type = 'square';
    click.frequency.setValueAtTime(cyber ? 3800 : 3200, t);
    click.frequency.exponentialRampToValueAtTime(cyber ? 1320 : 1100, t + 0.018);
    clickG.gain.setValueAtTime(0.055, t);
    clickG.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
    click.connect(clickG);
    clickG.connect(sfxGain);
    click.start(t);
    click.stop(t + 0.025);

    const thud = ctx.createOscillator();
    const thudG = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(cyber ? 178 : 158, t);
    thud.frequency.exponentialRampToValueAtTime(cyber ? 64 : 54, t + 0.07);
    thudG.gain.setValueAtTime(0.18, t);
    thudG.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
    thud.connect(thudG);
    thudG.connect(sfxGain);
    thud.start(t);
    thud.stop(t + 0.08);

    // 2. Upward bright harmonic confirm chirp matching highlight sweep
    const baseStart = cyber ? 587.33 : 440;
    const baseEnd = cyber ? 1174.66 : 880;
    const startFreq = baseStart + index * 36;
    const endFreq = baseEnd + index * 48;
    const sweep = ctx.createOscillator();
    const sweepG = ctx.createGain();
    sweep.type = 'sine';
    sweep.frequency.setValueAtTime(startFreq, t + 0.014);
    sweep.frequency.exponentialRampToValueAtTime(endFreq, t + 0.11);
    sweepG.gain.setValueAtTime(0.0001, t + 0.014);
    sweepG.gain.linearRampToValueAtTime(0.095, t + 0.028);
    sweepG.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    sweep.connect(sweepG);
    sweepG.connect(sfxGain);
    if (reverb) sweepG.connect(reverb);
    sweep.start(t + 0.014);
    sweep.stop(t + 0.15);
  }

  /** Mobile drawer reverse slide-out + glitch dissolve close SFX tuned to active theme */
  public drawerClose(theme: AudioThemeVariant = 'foundation'): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime;
    const cyber = theme === 'cybernetic';

    // 1. Crisp close trigger snap
    const snap = ctx.createOscillator();
    const snapG = ctx.createGain();
    snap.type = 'square';
    snap.frequency.setValueAtTime(cyber ? 5100 : 4400, t);
    snap.frequency.exponentialRampToValueAtTime(cyber ? 1280 : 1040, t + 0.018);
    snapG.gain.setValueAtTime(0.055, t);
    snapG.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
    snap.connect(snapG);
    snapG.connect(sfxGain);
    snap.start(t);
    snap.stop(t + 0.025);

    // 2. Reverse slide-out filtered sweep
    this.playNoiseSweep(cyber ? 2200 : 1850, cyber ? 420 : 340, 0.23, 0.15, cyber ? 2.8 : 2.3, true, 0.015);

    // 3. Descending micro-glitch strip dissolves
    const stepFreqs = cyber ? [1760, 1080, 660] : [1480, 880, 510];
    stepFreqs.forEach((freq, i) => {
      const start = t + 0.036 + i * 0.052;
      const gOsc = ctx.createOscillator();
      const gGain = ctx.createGain();
      gOsc.type = 'sawtooth';
      gOsc.frequency.setValueAtTime(freq, start);
      gOsc.frequency.exponentialRampToValueAtTime(freq * 0.58, start + 0.034);
      gGain.gain.setValueAtTime(0.038, start);
      gGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.038);
      gOsc.connect(gGain);
      gGain.connect(sfxGain);
      gOsc.start(start);
      gOsc.stop(start + 0.042);
    });
  }

  /** Subtle granular glitch flutter synced to periodic PV background cuts */
  public glitchFlicker(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime;

    const len = Math.floor(ctx.sampleRate * 0.045);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (i % 7 < 3 ? 1 : 0.15) * (1 - i / len);
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400 + Math.random() * 1400, t);
    bp.Q.value = 4.5;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.055, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);

    src.connect(bp);
    bp.connect(g);
    g.connect(sfxGain);
    src.start(t);
  }

  /** Frame 09 [SCAN MODE] granular CRT/datamosh interference burst */
  public ditherScan(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime;

    for (let i = 0; i < 6; i++) {
      const start = t + i * 0.022;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const base = D_PHRYGIAN_UPPER[(i * 2) % D_PHRYGIAN_UPPER.length];
      osc.frequency.setValueAtTime(base * 0.5, start);
      osc.frequency.setValueAtTime(base * 1.5, start + 0.009);

      g.gain.setValueAtTime(0.06, start);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.019);

      osc.connect(g);
      g.connect(sfxGain);
      osc.start(start);
      osc.stop(start + 0.021);
    }
  }

  /** Crisp tactical construct-shift lock SFX for Act II pinned scroll stepping (0..5) */
  public constructShift(index: number): void {
    const bus = this.getSfxBus();
    if (!bus || !bus.reverb) return;
    const { ctx, sfxGain, reverb } = bus;
    const t = ctx.currentTime;
    // D Phrygian scale stepping cleanly across 6 constructs
    const scale = [293.66, 311.13, 349.23, 392.0, 440.0, 466.16];
    const freq = scale[((index % scale.length) + scale.length) % scale.length];

    // 1. Short mechanical relay detent
    const click = ctx.createOscillator();
    const clickG = ctx.createGain();
    click.type = 'square';
    click.frequency.setValueAtTime(2400 + index * 140, t);
    click.frequency.exponentialRampToValueAtTime(680, t + 0.022);
    clickG.gain.setValueAtTime(0.045, t);
    clickG.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
    click.connect(clickG);
    clickG.connect(sfxGain);
    click.start(t);
    click.stop(t + 0.03);

    // 2. Tight damped low chassis shift
    const low = ctx.createOscillator();
    const lowG = ctx.createGain();
    low.type = 'sine';
    low.frequency.setValueAtTime(124, t);
    low.frequency.exponentialRampToValueAtTime(46, t + 0.08);
    lowG.gain.setValueAtTime(0.16, t);
    lowG.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    low.connect(lowG);
    lowG.connect(sfxGain);
    low.start(t);
    low.stop(t + 0.095);

    // 3. Crystalline D-Phrygian harmonic glint into dark reverb
    const glint = ctx.createOscillator();
    const glintG = ctx.createGain();
    glint.type = 'triangle';
    glint.frequency.setValueAtTime(freq * 2, t);
    glintG.gain.setValueAtTime(0.0001, t);
    glintG.gain.linearRampToValueAtTime(0.075, t + 0.005);
    glintG.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    glint.connect(glintG);
    glintG.connect(sfxGain);
    glintG.connect(reverb);
    glint.start(t);
    glint.stop(t + 0.34);
  }

  /** Monumental ascending D-Phrygian blade-lock strike for Act III Doctrine pillars (0, 1, 2) */
  public pillarStrike(index: number): void {
    const bus = this.getSfxBus();
    if (!bus || !bus.reverb) return;
    const { ctx, sfxGain, reverb } = bus;
    const t = ctx.currentTime;
    const tones = [293.66, 349.23, 440.0]; // D4 -> F4 -> A4
    const freq = tones[Math.min(2, Math.max(0, index))];

    this.duckDrone(0.52, 0.18);

    // 1. Tight architectural sub-impact
    const sub = ctx.createOscillator();
    const subG = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(132 + index * 18, t);
    sub.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    subG.gain.setValueAtTime(0.28, t);
    subG.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    sub.connect(subG);
    subG.connect(sfxGain);
    sub.start(t);
    sub.stop(t + 0.17);

    // 2. Metallic FM blade chime
    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modG = ctx.createGain();
    const chimeG = ctx.createGain();

    carrier.type = 'triangle';
    carrier.frequency.setValueAtTime(freq, t);
    mod.type = 'sine';
    mod.frequency.setValueAtTime(freq * 2.0, t);

    modG.gain.setValueAtTime(220, t);
    modG.gain.exponentialRampToValueAtTime(12, t + 0.35);

    chimeG.gain.setValueAtTime(0.0001, t);
    chimeG.gain.linearRampToValueAtTime(0.16, t + 0.006);
    chimeG.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);

    mod.connect(modG);
    modG.connect(carrier.frequency);
    carrier.connect(chimeG);
    chimeG.connect(sfxGain);
    chimeG.connect(reverb);

    carrier.start(t);
    mod.start(t);
    carrier.stop(t + 0.88);
    mod.stop(t + 0.88);
  }

  /** Cold Cathedral FM Bell for Case Study open & Monolith events */
  public monolithBell(): void {
    const bus = this.getSfxBus();
    if (!bus || !bus.reverb) return;
    const { ctx, sfxGain, reverb } = bus;
    const t = ctx.currentTime;
    this.duckDrone(0.55, 0.25);

    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const outGain = ctx.createGain();

    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(293.66, t); // D4

    mod.type = 'sine';
    mod.frequency.setValueAtTime(293.66 * 2.41, t); // Inharmonic bell partial

    modGain.gain.setValueAtTime(340, t);
    modGain.gain.exponentialRampToValueAtTime(8, t + 0.9);

    outGain.gain.setValueAtTime(0.0001, t);
    outGain.gain.linearRampToValueAtTime(0.2, t + 0.008);
    outGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.85);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(outGain);
    outGain.connect(sfxGain);
    outGain.connect(reverb);

    carrier.start(t);
    mod.start(t);
    carrier.stop(t + 1.9);
    mod.stop(t + 1.9);
  }

  /** Ascending crystalline D-Phrygian triad for Copy Email & Form Send */
  public signalOrdained(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, sfxGain } = bus;
    const t = ctx.currentTime;
    const notes = [587.33, 880.0, 1174.66]; // D5 -> A5 -> D6

    notes.forEach((freq, idx) => {
      const start = t + idx * 0.068;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.11, start + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);

      osc.connect(g);
      g.connect(sfxGain);
      osc.start(start);
      osc.stop(start + 0.58);
    });
  }

  public setThemeTrack(theme: AudioThemeVariant): void {
    const next = OST_SOURCE_BY_THEME[theme];
    if (this.ostSrc === next.src) return;

    const wasPlaying = this.ostPlaying || (this.enabled && !this.ostUserPaused);
    this.ostSrc = next.src;
    this.ostTime = 0;
    this.ostLastSec = -1;
    this.ostDuration = next.defaultDuration;

    if (this.ostEl) {
      this.ostEl.pause();
      this.ostEl.src = next.src;
      this.ostEl.currentTime = 0;
      this.ostEl.load();

      if (wasPlaying && this.enabled && !this.ostUserPaused) {
        this.syncNativeOstVolume();
        void this.ostEl.play().catch(() => {
          this.bindUnlockListeners();
        });
      }
    }

    this.notifyOst();
  }

  public async playOst(manual = true): Promise<boolean> {
    if (manual) {
      this.ostUserPaused = false;
    }
    const ctx = this.ensureContext();
    const el = this.ensureOstElement();
    if (!el) return false;

    if (manual && !this.enabled) {
      this.enabled = true;
      if (ctx) {
        this.startCathedralDrone(ctx);
        if (this.masterGain) {
          const now = ctx.currentTime;
          this.masterGain.gain.cancelScheduledValues(now);
          this.masterGain.gain.setTargetAtTime(document.hidden ? 0.0001 : 0.78, now, 0.15);
        }
      }
    }

    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    // Play natively via OS media pipeline so mobile scrolling never underruns AudioContext buffers
    this.syncNativeOstVolume();
    try {
      if (el.paused) {
        await el.play();
      }
      return true;
    } catch {
      this.bindUnlockListeners();
      return false;
    }
  }

  public pauseOst(byUser = true): void {
    if (byUser) this.ostUserPaused = true;
    if (this.ostEl && !this.ostEl.paused) {
      this.ostEl.pause();
    }
    this.ostPlaying = false;
    this.syncDroneBalance();
    this.notifyOst();
  }

  public seekOst(seconds: number): void {
    const el = this.ensureOstElement();
    if (!el) return;
    const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : this.ostDuration;
    const clamped = Math.max(0, Math.min(dur, seconds));
    el.currentTime = clamped;
    this.ostTime = clamped;
    this.ostLastSec = Math.floor(clamped);
    this.notifyOst();
  }

  public skipOst(deltaSeconds: number): void {
    const el = this.ensureOstElement();
    const cur = el ? el.currentTime : this.ostTime;
    this.seekOst(cur + deltaSeconds);
  }

  public setOstVolume(vol: number): void {
    const clamped = Math.max(0, Math.min(1, vol));
    this.ostVolume = clamped;
    this.syncNativeOstVolume();
    this.notifyOst();
  }

  public getOstState(): {
    playing: boolean;
    currentTime: number;
    duration: number;
    volume: number;
    userPaused: boolean;
  } {
    return {
      playing: this.ostPlaying,
      currentTime: this.ostEl ? this.ostEl.currentTime || this.ostTime : this.ostTime,
      duration:
        this.ostEl && Number.isFinite(this.ostEl.duration) && this.ostEl.duration > 0
          ? this.ostEl.duration
          : this.ostDuration,
      volume: this.ostVolume,
      userPaused: this.ostUserPaused,
    };
  }

  public subscribeOst(cb: () => void): () => void {
    this.ostSubscribers.add(cb);
    return () => {
      this.ostSubscribers.delete(cb);
    };
  }

  /** Returns normalized FFT + native-OST-reactive bar levels for visualizers */
  public getSpectrumBars(count = 16): number[] {
    const out: number[] = [];
    const hasCtx = this.enabled && this.analyser && this.freqBins && this.ctx?.state === 'running';
    if (hasCtx) {
      this.analyser!.getByteFrequencyData(this.freqBins!);
    }
    const maxBin = hasCtx ? Math.min(24, this.freqBins!.length - 1) : 15;
    const t = typeof performance !== 'undefined' ? performance.now() * 0.0045 : 0;

    for (let i = 0; i < count; i++) {
      let level = 0.12;
      if (hasCtx) {
        const binIdx = Math.min(maxBin, 1 + Math.floor((i / count) * maxBin));
        level = Math.max(level, Math.min(1, (this.freqBins![binIdx] ?? 0) / 185));
      }
      if (this.enabled && this.ostPlaying) {
        const pulse =
          0.26 +
          0.32 * Math.abs(Math.sin(t * 1.15 + i * 0.55)) +
          0.22 * Math.abs(Math.cos(t * 2.1 - i * 0.38));
        level = Math.max(level, Math.min(0.96, pulse));
      }
      out.push(level);
    }
    return out;
  }

  /** Returns 5 normalized equalizer levels [0.18..1] for the Cinema Header visualizer */
  public getVisualizerBars(): [number, number, number, number, number] {
    if (!this.enabled) {
      return [0.18, 0.18, 0.18, 0.18, 0.18];
    }
    const hasCtx = this.analyser && this.freqBins && this.ctx?.state === 'running';
    if (hasCtx) {
      this.analyser!.getByteFrequencyData(this.freqBins!);
    }
    const t = typeof performance !== 'undefined' ? performance.now() * 0.005 : 0;
    const picks = [1, 3, 6, 10, 15];
    const bars = picks.map((bin, i) => {
      let v = hasCtx ? Math.max(0.18, Math.min(1, (this.freqBins![bin] ?? 0) / 185)) : 0.18;
      if (this.ostPlaying) {
        const osc = 0.28 + 0.55 * Math.abs(Math.sin(t + i * 0.95));
        v = Math.max(v, Math.min(1, osc));
      }
      return v;
    });
    return [bars[0], bars[1], bars[2], bars[3], bars[4]];
  }
}

export const foundationAudio = new FoundationAudioEngine();
