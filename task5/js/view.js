
const SimonView = {
  pads: document.querySelectorAll('.pad'),
  startBtn: document.getElementById('start-btn'),
  levelText: document.getElementById('level'),
  messageText: document.getElementById('message'),

  audioContext: null,

  frequencies: [
    261.63,
    329.63,
    392.00,
    523.25
  ],

  initAudio() {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      return false;
    }

    if (!this.audioContext) {
      this.audioContext = new AudioContextClass();
    }

    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    return true;
  },

  playSound(index) {
    if (!this.initAudio()) return;

    const oscillator = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = this.frequencies[index];

    gain.gain.setValueAtTime(
      0.2,
      this.audioContext.currentTime
    );

    oscillator.connect(gain);
    gain.connect(this.audioContext.destination);

    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.2);
  },

  setPadActive(index, active) {
    this.pads[index].classList.toggle('active', active);
  },

  clearPads() {
    this.pads.forEach((pad) => {
      pad.classList.remove('active');
    });
  },

  renderLevel(level) {
    this.levelText.textContent = `Уровень: ${level}`;
  },

  showMessage(message) {
    this.messageText.textContent = message;
  },

  setStartDisabled(disabled) {
    this.startBtn.disabled = disabled;
  },

  bindPads(handler) {
    this.pads.forEach((pad) => {
      pad.addEventListener('click', () => {
        handler(Number(pad.dataset.index));
      });
    });
  },

  bindStart(handler) {
    this.startBtn.addEventListener('click', handler);
  }
};
