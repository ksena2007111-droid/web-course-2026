import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from '@todo/components/TodoItem';

const todo = { id: 'abc-1', text: 'Помыть посуду', completed: false };

describe('TodoItem', () => {
  it('показывает текст задачи', () => {
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Помыть посуду')).toBeInTheDocument();
  });

  it('при клике на «Удалить» вызывает onDelete с правильным id', async () => {
    const onDelete = vi.fn();
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={onDelete} />);

    await userEvent.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith('abc-1');
  });

  it('при клике на чекбокс вызывает onToggle с правильным id', async () => {
    const onToggle = vi.fn();
    render(<TodoItem todo={todo} onToggle={onToggle} onDelete={vi.fn()} />);

    await userEvent.click(screen.getByRole('checkbox'));

    expect(onToggle).toHaveBeenCalledWith('abc-1');
  });

  it('выполненная задача зачёркнута и отмечена, невыполненная — нет', () => {
    const { rerender } = render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Помыть посуду')).toHaveStyle({ textDecoration: 'none' });
    expect(screen.getByRole('checkbox')).not.toBeChecked();

    rerender(<TodoItem todo={{ ...todo, completed: true }} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Помыть посуду')).toHaveStyle({ textDecoration: 'line-through' });
    expect(screen.getByRole('checkbox')).toBeChecked();
  });
});
