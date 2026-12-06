import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoForm from '@todo/components/TodoForm';

describe('TodoForm', () => {
  it('рендерится: есть поле ввода, чекбокс и кнопка «Добавить»', () => {
    render(<TodoForm onAdd={vi.fn()} />);
    expect(screen.getByPlaceholderText('Введите задачу...')).toBeInTheDocument();
    expect(screen.getByLabelText('Выполнена сразу')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeInTheDocument();
  });

  it('при вводе текста и клике на «Добавить» вызывает onAdd с текстом и completed=false', async () => {
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    await userEvent.type(screen.getByPlaceholderText('Введите задачу...'), 'Купить хлеб');
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith('Купить хлеб', false);
  });

  it('передаёт completed=true, если отмечено «Выполнена сразу»', async () => {
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    await userEvent.type(screen.getByPlaceholderText('Введите задачу...'), 'Уже сделано');
    await userEvent.click(screen.getByLabelText('Выполнена сразу'));
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).toHaveBeenCalledWith('Уже сделано', true);
  });

  it('обрезает пробелы по краям текста', async () => {
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    await userEvent.type(screen.getByPlaceholderText('Введите задачу...'), '   Позвонить   ');
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).toHaveBeenCalledWith('Позвонить', false);
  });

  it('очищает поле и чекбокс после добавления', async () => {
    render(<TodoForm onAdd={vi.fn()} />);
    const input = screen.getByPlaceholderText('Введите задачу...');
    const checkbox = screen.getByLabelText('Выполнена сразу');

    await userEvent.type(input, 'Задача');
    await userEvent.click(checkbox);
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(input).toHaveValue('');
    expect(checkbox).not.toBeChecked();
  });

  it('не вызывает onAdd для пустой строки и строки из пробелов', async () => {
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    await userEvent.type(screen.getByPlaceholderText('Введите задачу...'), '    ');
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).not.toHaveBeenCalled();
  });
});
