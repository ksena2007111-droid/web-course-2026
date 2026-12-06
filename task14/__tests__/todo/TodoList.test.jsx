import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import TodoList from '@todo/components/TodoList';

describe('TodoList', () => {
  it('для пустого списка показывает «Пока задач нет»', () => {
    render(<TodoList todos={[]} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Пока задач нет')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('рисует по одному элементу на каждую задачу', () => {
    const todos = [
      { id: '1', text: 'Первая', completed: false },
      { id: '2', text: 'Вторая', completed: true },
    ];
    render(<TodoList todos={todos} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Первая')).toBeInTheDocument();
    expect(screen.getByText('Вторая')).toBeInTheDocument();
  });
});
