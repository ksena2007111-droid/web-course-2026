
const SimonController = {
  gameVersion: 0,

  wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  },

  isCurrentGame(version) {
    return version === this.gameVersion;
  },

  async flashPad(index, duration, version, withSound = true) {
    SimonView.setPadActive(index, true);

    if (withSound) {
      SimonView.playSound(index);
    }

    await this.wait(duration);

    if (!this.isCurrentGame(version)) return;

    SimonView.setPadActive(index, false);
  },

  async showSequence(version) {
    SimonModel.setShowing(true);
    SimonView.showMessage('Запоминайте...');

    await this.wait(600);

    if (!this.isCurrentGame(version)) return;

    const sequence = SimonModel.getSequence();

    for (const index of sequence) {
      await this.flashPad(index, 500, version);

      if (!this.isCurrentGame(version)) return;

      await this.wait(250);

      if (!this.isCurrentGame(version)) return;
    }

    SimonModel.setShowing(false);
    SimonView.showMessage('Ваш ход');
  },

  async nextRound(version) {
    if (!this.isCurrentGame(version)) return;

    SimonModel.resetPlayerIndex();
    SimonModel.addStep();

    SimonView.renderLevel(SimonModel.getLevel());

    await this.showSequence(version);
  },

  gameOver() {
    this.gameVersion += 1;

    SimonModel.finishGame();

    SimonView.clearPads();
    SimonView.setStartDisabled(false);

    SimonView.showMessage(
      `Вы дошли до уровня ${SimonModel.getLevel()}. Нажмите «Старт», чтобы сыграть снова`
    );
  },

  handlePadClick(index) {
    if (!SimonModel.isPlaying() || SimonModel.isShowing()) {
      return;
    }

    const currentVersion = this.gameVersion;

    SimonView.playSound(index);

    this.flashPad(index, 200, currentVersion, false);

    const result = SimonModel.checkAnswer(index);

    if (result === 'wrong') {
      this.gameOver();
      return;
    }

    if (result === 'round-complete') {
      SimonModel.setShowing(true);
      SimonView.showMessage('Верно!');

      this.wait(800).then(() => {
        if (this.isCurrentGame(currentVersion)) {
          this.nextRound(currentVersion);
        }
      });
    }
  },

  startGame() {
    if (SimonModel.isPlaying()) return;

    this.gameVersion += 1;

    const currentVersion = this.gameVersion;

    SimonModel.startGame();

    SimonView.initAudio();

    SimonView.clearPads();
    SimonView.renderLevel(0);
    SimonView.setStartDisabled(true);

    this.nextRound(currentVersion);
  },

  init() {
    SimonView.bindStart(() => this.startGame());

    SimonView.bindPads((index) => {
      this.handlePadClick(index);
    });
  }
};
