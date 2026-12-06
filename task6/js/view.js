
const SnakeView = {
  cellSize: 20,

  canvas: document.getElementById('game'),
  scoreText: document.getElementById('score'),
  gameOverBox: document.getElementById('game-over'),
  finalScoreText: document.getElementById('final-score'),
  restartBtn: document.getElementById('restart-btn'),

  ctx: null,

  init() {
    this.ctx = this.canvas.getContext('2d');
  },

  drawCell(cell, color) {
    this.ctx.fillStyle = color;

    this.ctx.fillRect(
      cell.x * this.cellSize,
      cell.y * this.cellSize,
      this.cellSize - 1,
      this.cellSize - 1
    );
  },

  draw(model) {
    this.ctx.clearRect(
      0,
      0,
      this.canvas.width,
      this.canvas.height
    );

    this.drawCell(model.apple, '#e0455a');

    model.snake.forEach((segment, index) => {
      this.drawCell(
        segment,
        index === 0 ? '#3b2a9e' : '#5b3fd6'
      );
    });
  },

  updateScore(score) {
    this.scoreText.textContent = `Счёт: ${score}`;
  },

  showGameOver(score) {
    this.finalScoreText.textContent = `Ваш счёт: ${score}`;
    this.gameOverBox.hidden = false;
  },

  hideGameOver() {
    this.gameOverBox.hidden = true;
  },

  onRestart(handler) {
    this.restartBtn.addEventListener('click', handler);
  }
};

SnakeView.init();
