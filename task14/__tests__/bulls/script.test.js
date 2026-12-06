import { describe, it, expect, beforeEach } from 'vitest';
import { loadGame } from './loadGame.js';

let game;
beforeEach(() => {
  game = loadGame();
});

describe('countBullsAndCows', () => {
  it('обычный случай: 2 быка и 2 коровы', () => {
    expect(game.countBullsAndCows('1234', '1243')).toEqual({ bulls: 2, cows: 2 });
  });

  it('полное совпадение: 4 быка, 0 коров', () => {
    expect(game.countBullsAndCows('1234', '1234')).toEqual({ bulls: 4, cows: 0 });
  });

  it('все цифры угаданы, но не на своих местах: 0 быков, 4 коровы', () => {
    expect(game.countBullsAndCows('1234', '4321')).toEqual({ bulls: 0, cows: 4 });
  });

  it('нет совпадений: 0 быков, 0 коров', () => {
    expect(game.countBullsAndCows('1234', '5678')).toEqual({ bulls: 0, cows: 0 });
  });

  it('один бык и больше ничего', () => {
    expect(game.countBullsAndCows('1234', '1567')).toEqual({ bulls: 1, cows: 0 });
  });

  it('одна корова и больше ничего', () => {
    expect(game.countBullsAndCows('1234', '5671')).toEqual({ bulls: 0, cows: 1 });
  });
});

describe('validateGuess', () => {
  it('принимает корректный ввод из 4 разных цифр', () => {
    expect(game.validateGuess('1234')).toEqual({ valid: true });
    expect(game.validateGuess('9087')).toEqual({ valid: true });
  });

  it('отклоняет пустую строку', () => {
    const r = game.validateGuess('');
    expect(r.valid).toBe(false);
    expect(r.message).toBe('Введите ровно 4 цифры');
  });

  it('отклоняет слишком короткий ввод', () => {
    expect(game.validateGuess('123').valid).toBe(false);
  });

  it('отклоняет слишком длинный ввод', () => {
    expect(game.validateGuess('12345').valid).toBe(false);
  });

  it('отклоняет буквы и символы', () => {
    expect(game.validateGuess('abcd').valid).toBe(false);
    expect(game.validateGuess('12 4').valid).toBe(false);
    expect(game.validateGuess('12-4').valid).toBe(false);
  });

  it('отклоняет повторяющиеся цифры с понятным сообщением', () => {
    const r = game.validateGuess('1123');
    expect(r.valid).toBe(false);
    expect(r.message).toBe('Цифры не должны повторяться');
  });
});

describe('generateSecretNumber', () => {
  it('всегда возвращает 4 разные цифры (проверка на 100 запусках)', () => {
    for (let i = 0; i < 100; i++) {
      const secret = game.generateSecretNumber();
      expect(secret).toMatch(/^\d{4}$/);
      expect(new Set(secret).size).toBe(4);
    }
  });
});

describe('getAttemptsWord', () => {
  it('правильно склоняет слово «попытка»', () => {
    expect(game.getAttemptsWord(1)).toBe('попытку');
    expect(game.getAttemptsWord(2)).toBe('попытки');
    expect(game.getAttemptsWord(5)).toBe('попыток');
    expect(game.getAttemptsWord(11)).toBe('попыток');
    expect(game.getAttemptsWord(21)).toBe('попытку');
  });
});

describe('игра в DOM', () => {
  function submitGuess(value) {
    const input = document.getElementById('guess-input');
    input.value = value;
    document.getElementById('guess-form').dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true })
    );
  }

  it('некорректный ввод показывает ошибку и не считается попыткой', () => {
    submitGuess('12');
    expect(document.getElementById('error-message').hidden).toBe(false);
    expect(document.getElementById('error-message').textContent).toBe('Введите ровно 4 цифры');
    expect(document.getElementById('attempts-counter').textContent).toBe('Попыток: 0');
  });

  it('неверная попытка попадает в историю и увеличивает счётчик', () => {
    const secret = game.getSecret();
    // число, гарантированно не равное загаданному
    const wrong = secret === '0123' ? '4567' : '0123';
    submitGuess(wrong);
    expect(document.getElementById('attempts-counter').textContent).toBe('Попыток: 1');
    expect(document.querySelectorAll('.history-item')).toHaveLength(1);
    expect(document.getElementById('win-message').hidden).toBe(true);
  });

  it('угадывание числа заканчивает игру победой', () => {
    submitGuess(game.getSecret());
    const win = document.getElementById('win-message');
    expect(win.hidden).toBe(false);
    expect(win.textContent).toContain('Победа!');
    expect(win.textContent).toContain('за 1 попытку');
    expect(document.getElementById('guess-input').disabled).toBe(true);
  });

  it('«Новая игра» сбрасывает историю и счётчик', () => {
    submitGuess(game.getSecret());
    document.getElementById('new-game-btn').click();
    expect(document.querySelectorAll('.history-item')).toHaveLength(0);
    expect(document.getElementById('attempts-counter').textContent).toBe('Попыток: 0');
    expect(document.getElementById('win-message').hidden).toBe(true);
    expect(document.getElementById('guess-input').disabled).toBe(false);
  });
});
