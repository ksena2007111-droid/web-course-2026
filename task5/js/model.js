
const SimonModel = {
  state: {
    sequence: [],
    playerIndex: 0,
    isShowing: false,
    isPlaying: false
  },

  startGame() {
    this.state.sequence = [];
    this.state.playerIndex = 0;
    this.state.isShowing = false;
    this.state.isPlaying = true;
  },

  addStep() {
    const randomIndex = Math.floor(Math.random() * 4);
    this.state.sequence.push(randomIndex);
  },

  checkAnswer(index) {
    if (index !== this.state.sequence[this.state.playerIndex]) {
      this.state.isPlaying = false;
      return 'wrong';
    }

    this.state.playerIndex += 1;

    if (this.state.playerIndex === this.state.sequence.length) {
      return 'round-complete';
    }

    return 'correct';
  },

  setShowing(value) {
    this.state.isShowing = value;
  },

  finishGame() {
    this.state.isPlaying = false;
    this.state.isShowing = false;
  },

  getSequence() {
    return [...this.state.sequence];
  },

  getLevel() {
    return this.state.sequence.length;
  },

  isPlaying() {
    return this.state.isPlaying;
  },

  isShowing() {
    return this.state.isShowing;
  },

  resetPlayerIndex() {
    this.state.playerIndex = 0;
  }
};
