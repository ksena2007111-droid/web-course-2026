import { Injectable } from '@angular/core';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export type Filter = 'all' | 'active' | 'completed';
export type Sort = 'default' | 'alphabet' | 'newest' | 'oldest';

// Сервис хранит задачи и всю логику работы с ними.
// providedIn: 'root' — Angular создаёт ОДИН экземпляр на всё приложение
// и внедряет его в любой компонент, который попросит его в конструкторе.
@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly storageKey = 'todos';
  private todos: Todo[] = [];

  constructor() {
    this.load();
  }

  // Добавление задачи. Возвращает false, если текст пустой
  add(text: string, completed = false): boolean {
    const trimmed = text.trim();
    if (!trimmed) {
      return false;
    }
    this.todos.push({
      id: crypto.randomUUID(),
      text: trimmed,
      completed,
      createdAt: Date.now(),
    });
    this.save();
    return true;
  }

  toggle(id: string): void {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.save();
    }
  }

  remove(id: string): void {
    this.todos = this.todos.filter((t) => t.id !== id);
    this.save();
  }

  // Фильтрация и сортировка — как useMemo в React-версии
  getVisible(filter: Filter, sort: Sort): Todo[] {
    const result = this.todos.filter((t) => {
      if (filter === 'active') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    });

    if (sort === 'alphabet') {
      result.sort((a, b) => a.text.localeCompare(b.text, 'ru'));
    } else if (sort === 'newest') {
      result.sort((a, b) => b.createdAt - a.createdAt);
    } else if (sort === 'oldest') {
      result.sort((a, b) => a.createdAt - b.createdAt);
    }
    return result;
  }

  get total(): number {
    return this.todos.length;
  }

  get activeCount(): number {
    return this.todos.filter((t) => !t.completed).length;
  }

  get completedCount(): number {
    return this.todos.filter((t) => t.completed).length;
  }

  private save(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
  }

  private load(): void {
    try {
      const saved = localStorage.getItem(this.storageKey);
      this.todos = saved ? JSON.parse(saved) : [];
    } catch {
      this.todos = []; // повреждённые данные в localStorage — начинаем с пустого списка
    }
  }
}
