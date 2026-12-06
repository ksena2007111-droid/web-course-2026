import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // тесты импортируют код из соседних папок, сам код лабораторных не копируется
      '@todo': path.resolve(dir, '../task8-9/task8-9/todo-react/src'),
      '@bulls': path.resolve(dir, '../task4'),
    },
    // один экземпляр React для тестов и для кода из соседней папки
    dedupe: ['react', 'react-dom'],
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./setup.js'],
    css: false,
  },
});
