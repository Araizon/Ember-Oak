// Procedural Web Audio API Fireplace Sound Generator
// Generates gentle wood crackle and warm low rumble without any external MP3/WAV dependencies

class FireplaceAudio {
  private ctx: AudioContext | null = null;
  private isRunning = false;
  private masterGain: GainNode | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;
  private timer: number | null = null;

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public start() {
    this.initContext();
    if (!this.ctx) return;
    if (this.isRunning) return;

    this.isRunning = true;
    const now = this.ctx.currentTime;

    // Master volume
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.01, now);
    this.masterGain.gain.linearRampToValueAtTime(0.18, now + 1.2);
    this.masterGain.connect(this.ctx.destination);

    // Warm Low Rumble (Brown Noise)
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.8; // Boost rumble
    }

    this.noiseNode = this.ctx.createBufferSource();
    this.noiseNode.buffer = buffer;
    this.noiseNode.loop = true;

    // Lowpass filter for warm hearth resonance
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(380, now);

    this.noiseNode.connect(filter);
    filter.connect(this.masterGain);
    this.noiseNode.start();

    // Wood Crackle and Pop Impulses
    this.scheduleCrackle();
  }

  private scheduleCrackle() {
    if (!this.isRunning || !this.ctx || !this.masterGain) return;

    const delay = 120 + Math.random() * 600; // ms between crackles
    this.timer = window.setTimeout(() => {
      this.triggerPop();
      this.scheduleCrackle();
    }, delay);
  }

  private triggerPop() {
    if (!this.ctx || !this.masterGain || !this.isRunning) return;

    const now = this.ctx.currentTime;
    const popOsc = this.ctx.createOscillator();
    const popGain = this.ctx.createGain();
    const popFilter = this.ctx.createBiquadFilter();

    // Sudden high-frequency spark or low snap
    const isSnapping = Math.random() > 0.4;
    popFilter.type = 'bandpass';
    popFilter.frequency.setValueAtTime(isSnapping ? 1200 + Math.random() * 1800 : 250 + Math.random() * 400, now);
    popFilter.Q.setValueAtTime(3.0, now);

    popGain.gain.setValueAtTime(0.04 + Math.random() * 0.08, now);
    popGain.gain.exponentialRampToValueAtTime(0.0001, now + (0.015 + Math.random() * 0.04));

    popOsc.type = 'triangle';
    popOsc.frequency.setValueAtTime(isSnapping ? 800 + Math.random() * 600 : 160 + Math.random() * 120, now);

    popOsc.connect(popFilter);
    popFilter.connect(popGain);
    popGain.connect(this.masterGain);

    popOsc.start(now);
    popOsc.stop(now + 0.08);
  }

  public stop() {
    if (!this.isRunning) return;
    this.isRunning = false;

    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.linearRampToValueAtTime(0.001, now + 0.5);
      setTimeout(() => {
        try {
          this.noiseNode?.stop();
          this.noiseNode?.disconnect();
          this.masterGain?.disconnect();
        } catch (_) {}
      }, 550);
    }
  }

  public getPlaying(): boolean {
    return this.isRunning;
  }
}

export const fireplaceSound = new FireplaceAudio();
