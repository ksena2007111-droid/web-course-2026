import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const bullsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../task4');

// script.js — обычный скрипт без export, который сразу работает с DOM.
// Чтобы не менять игру, подставляем в jsdom разметку из index.html,
// выполняем скрипт и достаём из него нужные функции.
export function loadGame() {
  const html = fs.readFileSync(path.join(bullsDir, 'index.html'), 'utf-8');
  const script = fs.readFileSync(path.join(bullsDir, 'script.js'), 'utf-8');

  const body = html
    .match(/<body[^>]*>([\s\S]*)<\/body>/i)[1]
    .replace(/<script[\s\S]*?<\/script>/gi, '');
  document.body.innerHTML = body;

  const factory = new Function(`
    ${script}
    return {
      generateSecretNumber, validateGuess, countBullsAndCows, getAttemptsWord,
      getSecret: () => secretNumber,
    };
  `);
  return factory();
}
