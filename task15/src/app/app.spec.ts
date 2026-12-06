import { TestBed, ComponentFixture } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let el: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  // ввод текста в поле: ngModel обновляет свойство компонента
  async function addTodo(text: string) {
    const input = el.querySelector('input[type="text"]') as HTMLInputElement;
    input.value = text;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();
    (el.querySelector('button[type="submit"]') as HTMLButtonElement).click();
    fixture.detectChanges();
  }

  it('показывает «Пока задач нет» (*ngIf), пока список пуст', () => {
    expect(el.querySelector('.empty')?.textContent).toContain('Пока задач нет');
    expect(el.querySelector('ul')).toBeNull();
  });

  it('[(ngModel)] + *ngFor: добавленная задача появляется в списке', async () => {
    await addTodo('Сделать лабу');
    expect(el.querySelectorAll('li')).toHaveLength(1);
    expect(el.querySelector('li')?.textContent).toContain('Сделать лабу');
    expect(el.querySelector('.empty')).toBeNull();
    expect((el.querySelector('input[type="text"]') as HTMLInputElement).value).toBe('');
  });

  it('пустой ввод показывает ошибку (*ngIf) и не добавляет задачу', async () => {
    await addTodo('   ');
    expect(el.querySelector('.error')?.textContent).toContain('Введите текст задачи');
    expect(el.querySelectorAll('li')).toHaveLength(0);
  });

  it('удаляет задачу по кнопке «Удалить»', async () => {
    await addTodo('Временная');
    (el.querySelector('.delete') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(el.querySelectorAll('li')).toHaveLength(0);
    expect(el.textContent).toContain('Всего задач: 0');
  });

  it('чекбокс переключает статус и обновляет статистику', async () => {
    await addTodo('Задача');
    (el.querySelector('li input[type="checkbox"]') as HTMLInputElement).click();
    fixture.detectChanges();
    expect(el.textContent).toContain('Завершённых: 1');
    expect(el.querySelector('li .done')).not.toBeNull();
  });

  it('фильтр «Завершённые» скрывает активные задачи', async () => {
    await addTodo('Активная');
    const filterButtons = el.querySelectorAll('.filters button');
    (filterButtons[2] as HTMLButtonElement).click(); // «Завершённые»
    fixture.detectChanges();
    expect(el.querySelectorAll('li')).toHaveLength(0);
    expect(el.querySelector('.empty')).not.toBeNull();
  });
});
