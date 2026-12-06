import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms'; // нужен для [(ngModel)]
import { Filter, Sort, Todo, TodoService } from './todo.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // свойства компонента (аналог useState в React)
  newText = '';
  newCompleted = false;
  error = '';
  filter: Filter = 'all';
  sort: Sort = 'default';
  visibleTodos: Todo[] = [];

  readonly filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Все' },
    { value: 'active', label: 'Активные' },
    { value: 'completed', label: 'Завершённые' },
  ];

  // Dependency Injection: Angular сам передаёт готовый TodoService в конструктор
  constructor(public todoService: TodoService) {
    this.updateView();
  }

  addTodo(): void {
    if (!this.todoService.add(this.newText, this.newCompleted)) {
      this.error = 'Введите текст задачи';
      return;
    }
    this.error = '';
    this.newText = '';
    this.newCompleted = false;
    this.updateView();
  }

  toggle(id: string): void {
    this.todoService.toggle(id);
    this.updateView();
  }

  remove(id: string): void {
    this.todoService.remove(id);
    this.updateView();
  }

  setFilter(filter: Filter): void {
    this.filter = filter;
    this.updateView();
  }

  // вызывается при смене сортировки и после любого изменения списка
  updateView(): void {
    this.visibleTodos = this.todoService.getVisible(this.filter, this.sort);
  }

  trackById(_index: number, todo: Todo): string {
    return todo.id;
  }
}
