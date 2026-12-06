
const SnakeController = {
  moveInterval: 150,
  lastMoveTime: null,
  animationId: null,

  init() {
    document.addEventListener('keydown', (event) => {
      this.handleKey(event);
    });

    SnakeView.onRestart(() => {
      this.start();
    });

    this.start();
  },

  start() {
    SnakeModel.reset();
    this.lastMoveTime = null;

    SnakeView.updateScore(SnakeModel.score);
    SnakeView.hideGameOver();

    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
    }

    this.animationId = requestAnimationFrame((time) => {
      this.loop(time);
    });
  },

  handleKey(event) {
    const directions = {
      ArrowUp: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 }
    };

    const newDir = directions[event.key];

    if (!newDir || SnakeModel.gameOver) return;

    event.preventDefault();

    SnakeModel.changeDirection(newDir);
  },

  update(currentTime) {
    if (this.lastMoveTime === null) {
      this.lastMoveTime = currentTime;
    }

    if (currentTime - this.lastMoveTime >= this.moveInterval) {
      this.lastMoveTime = currentTime;

      if (!SnakeModel.gameOver) {
        SnakeModel.moveSnake();
        SnakeView.updateScore(SnakeModel.score);

        if (SnakeModel.gameOver) {
          SnakeView.showGameOver(SnakeModel.score);
        }
      }
    }
  },

  loop(currentTime) {
    this.update(currentTime);
    SnakeView.draw(SnakeModel);

    if (!SnakeModel.gameOver) {
      this.animationId = requestAnimationFrame((time) => {
        this.loop(time);
      });
    } else {
      this.animationId = null;
    }
  }
};
