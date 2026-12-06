import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@todo/App';

// задачи с разными текстами и createdAt, чтобы порядок при каждой сортировке был разным
const seed = [
  { id: 'a', text: 'Яблоко', completed: false, createdAt: 200 },
  { id: 'b', text: 'Арбуз', completed: true, createdAt: 300 },
  { id: 'c', text: 'Мясо', completed: false, createdAt: 100 },
];

function seedStorage() {
  localStorage.setItem('todos', JSON.stringify(seed));
}

// тексты задач в том порядке, в котором они показаны
function shownTexts() {
  return screen
    .queryAllByRole('listitem')
    .map((li) => li.textContent.replace('Удалить', '').trim());
}

async function addTodo(text) {
  await userEvent.type(screen.getByPlaceholderText('Введите задачу...'), text);
  await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));
}

describe('App', () => {
  it('сначала задач нет', () => {
    render(<App />);
    expect(screen.getByText('Пока задач нет')).toBeInTheDocument();
    expect(screen.getByText('Всего задач: 0')).toBeInTheDocument();
  });

  it('добавляет задачу и обновляет счётчики', async () => {
    render(<App />);
    await addTodo('Купить молоко');

    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
    expect(screen.getByText('Всего задач: 1')).toBeInTheDocument();
    expect(screen.getByText('Активных: 1')).toBeInTheDocument();
  });

  it('удаляет задачу', async () => {
    render(<App />);
    await addTodo('Временная');
    await userEvent.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(screen.queryByText('Временная')).not.toBeInTheDocument();
    expect(screen.getByText('Всего задач: 0')).toBeInTheDocument();
  });

  it('переключает статус задачи и пересчитывает статистику', async () => {
    render(<App />);
    await addTodo('Сделать лабу');
    await userEvent.click(screen.getByRole('checkbox', { name: 'Сделать лабу' }));

    expect(screen.getByText('Активных: 0')).toBeInTheDocument();
    expect(screen.getByText('Завершённых: 1')).toBeInTheDocument();
  });

  it('фильтр «Активные» и «Завершённые» скрывает лишние задачи', async () => {
    seedStorage();
    render(<App />);

    await userEvent.click(screen.getByRole('button', { name: 'Активные' }));
    expect(shownTexts()).toEqual(['Яблоко', 'Мясо']);

    await userEvent.click(screen.getByRole('button', { name: 'Завершённые' }));
    expect(shownTexts()).toEqual(['Арбуз']);

    await userEvent.click(screen.getByRole('button', { name: 'Все' }));
    expect(shownTexts()).toHaveLength(3);
  });

  it('фильтр, под который ничего не подходит, показывает «Пока задач нет»', async () => {
    localStorage.setItem(
      'todos',
      JSON.stringify([{ id: 'x', text: 'Одна', completed: false, createdAt: 1 }])
    );
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Завершённые' }));
    expect(screen.getByText('Пока задач нет')).toBeInTheDocument();
  });

  it('все четыре сортировки дают ожидаемый порядок', async () => {
    seedStorage();
    render(<App />);
    const select = screen.getByLabelText('Сортировка:');

    expect(shownTexts()).toEqual(['Яблоко', 'Арбуз', 'Мясо']); // по умолчанию

    await userEvent.selectOptions(select, 'alphabet');
    expect(shownTexts()).toEqual(['Арбуз', 'Мясо', 'Яблоко']);

    await userEvent.selectOptions(select, 'newest');
    expect(shownTexts()).toEqual(['Арбуз', 'Яблоко', 'Мясо']);

    await userEvent.selectOptions(select, 'oldest');
    expect(shownTexts()).toEqual(['Мясо', 'Яблоко', 'Арбуз']);
  });

  it('сохраняет задачи в localStorage', async () => {
    render(<App />);
    await addTodo('Запомнить меня');

    const saved = JSON.parse(localStorage.getItem('todos'));
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({ text: 'Запомнить меня', completed: false });
    expect(typeof saved[0].id).toBe('string');
  });

  it('загружает задачи из localStorage при старте', () => {
    seedStorage();
    render(<App />);
    expect(shownTexts()).toHaveLength(3);
    expect(screen.getByText('Всего задач: 3')).toBeInTheDocument();
    expect(within(screen.getByRole('list')).getByText('Арбуз')).toBeInTheDocument();
  });
});
