
const SnakeModel = {
  gridSize: 20,
  appleValue: 1,

  snake: [],
  direction: {},
  nextDirection: {},
  score: 0,
  gameOver: false,
  apple: null,
  growthPending: 0,
  wallBounces: 3,

  reset() {
    this.snake = [
      { x: 5, y: 10 },
      { x: 4, y: 10 },
      { x: 3, y: 10 }
    ];

    this.direction = { x: 1, y: 0 };
    this.nextDirection = { x: 1, y: 0 };
    this.score = 0;
    this.gameOver = false;
    this.growthPending = 0;
    this.apple = this.spawnApple();
    this.wallBounces = 3;
  },

  spawnApple() {
    let position;

    do {
      position = {
        x: Math.floor(Math.random() * this.gridSize),
        y: Math.floor(Math.random() * this.gridSize)
      };
    } while (this.isOnSnake(position, this.snake));

    return position;
  },

  isOnSnake(cell, body) {
    return body.some(
      (segment) =>
        segment.x === cell.x &&
        segment.y === cell.y
    );
  },

  changeDirection(newDir) {
    const isReverse =
      newDir.x === -this.direction.x &&
      newDir.y === -this.direction.y;

    if (isReverse) return;

    this.nextDirection = newDir;
  },

  moveSnake() {
    const head = this.snake[0];

    let newDirection = { ...this.nextDirection };

    let nextHead = {
      x: head.x + newDirection.x,
      y: head.y + newDirection.y
    };

    // Левая стена — поворот вверх
    if (nextHead.x < 0) {
      newDirection = { x: 0, y: -1 };

    // Правая стена — поворот вниз
    } else if (nextHead.x >= this.gridSize) {
      newDirection = { x: 0, y: 1 };

    // Верхняя стена — поворот вправо
    } else if (nextHead.y < 0) {
      newDirection = { x: 1, y: 0 };

    // Нижняя стена — поворот влево
    } else if (nextHead.y >= this.gridSize) {
      newDirection = { x: -1, y: 0 };
    }

    this.direction = newDirection;
    this.nextDirection = { ...newDirection };

    nextHead = {
      x: head.x + newDirection.x,
      y: head.y + newDirection.y
    };

    const ateApple =
      nextHead.x === this.apple.x &&
      nextHead.y === this.apple.y;

    const bodyToCheck = ateApple
      ? this.snake
      : this.snake.slice(0, -1);

    if (this.isOnSnake(nextHead, bodyToCheck)) {
      this.gameOver = true;
      return;
    }

    this.snake.unshift(nextHead);

    if (ateApple) {
      this.score += this.appleValue;
      this.growthPending += this.appleValue;
      this.apple = this.spawnApple();
    }

    if (this.growthPending > 0) {
      this.growthPending -= 1;
    } else {
      this.snake.pop();
    }
  }
};
