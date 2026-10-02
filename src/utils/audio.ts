// Web Audio API procedural celestial drone generator
class CelestialSoundSystem {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private oscillators: OscillatorNode[] = [];
  private gainNode: GainNode | null = null;

  public init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public start() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    // Master gain
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.gainNode.gain.exponentialRampToValueAtTime(0.12, this.ctx.currentTime + 3);
    this.gainNode.connect(this.ctx.destination);

    // Warm celestial chord frequencies: C# drone (Root 68.68Hz, fifth 103.0Hz, octave 137.3Hz, ninth 154.5Hz)
    const baseFreqs = [68.68, 103.02, 137.36, 206.04, 274.72];

    this.oscillators = baseFreqs.map((freq, index) => {
      const osc = this.ctx!.createOscillator();
      const oscGain = this.ctx!.createGain();

      osc.type = index % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);

      // Subtle detune for shimmer
      osc.detune.setValueAtTime((index - 2) * 4, this.ctx!.currentTime);

      // Individual gain
      const individualVolume = index === 0 ? 0.35 : 0.15 / (index + 1);
      oscGain.gain.setValueAtTime(individualVolume, this.ctx!.currentTime);

      osc.connect(oscGain);
      oscGain.connect(this.gainNode!);
      osc.start();
      return osc;
    });

    this.isPlaying = true;
  }

  public stop() {
    if (!this.ctx || !this.gainNode) return;

    this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, this.ctx.currentTime);
    this.gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.5);

    setTimeout(() => {
      this.oscillators.forEach(osc => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      this.oscillators = [];
      this.isPlaying = false;
    }, 1500);
  }
}

export const celestialAudio = new CelestialSoundSystem();
