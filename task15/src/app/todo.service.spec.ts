import { TodoService } from './todo.service';

describe('TodoService', () => {
  let service: TodoService;

  beforeEach(() => {
    localStorage.clear();
    service = new TodoService();
  });

  it('добавляет задачу с обрезкой пробелов', () => {
    expect(service.add('  Купить хлеб  ')).toBe(true);
    expect(service.getVisible('all', 'default')[0].text).toBe('Купить хлеб');
  });

  it('не добавляет пустую задачу', () => {
    expect(service.add('   ')).toBe(false);
    expect(service.total).toBe(0);
  });

  it('переключает статус и считает статистику', () => {
    service.add('a');
    service.add('b', true);
    const id = service.getVisible('all', 'default')[0].id;
    service.toggle(id);
    expect(service.completedCount).toBe(2);
    expect(service.activeCount).toBe(0);
  });

  it('удаляет задачу по id', () => {
    service.add('a');
    service.add('b');
    service.remove(service.getVisible('all', 'default')[0].id);
    expect(service.total).toBe(1);
    expect(service.getVisible('all', 'default')[0].text).toBe('b');
  });

  it('фильтрует активные и завершённые', () => {
    service.add('active');
    service.add('done', true);
    expect(service.getVisible('active', 'default').map((t) => t.text)).toEqual(['active']);
    expect(service.getVisible('completed', 'default').map((t) => t.text)).toEqual(['done']);
  });

  it('сортирует по алфавиту', () => {
    ['Яблоко', 'Арбуз', 'Мясо'].forEach((t) => service.add(t));
    expect(service.getVisible('all', 'alphabet').map((t) => t.text)).toEqual(['Арбуз', 'Мясо', 'Яблоко']);
  });

  it('сохраняет задачи в localStorage и загружает их в новом экземпляре', () => {
    service.add('Запомнить');
    const another = new TodoService();
    expect(another.getVisible('all', 'default').map((t) => t.text)).toEqual(['Запомнить']);
  });

  it('не падает на повреждённых данных в localStorage', () => {
    localStorage.setItem('todos', '{не json');
    expect(new TodoService().total).toBe(0);
  });
});
