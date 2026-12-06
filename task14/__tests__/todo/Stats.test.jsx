import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Stats from '@todo/components/Stats';

describe('Stats', () => {
  it('считает всего, активных и завершённых', () => {
    const todos = [
      { id: '1', text: 'a', completed: true },
      { id: '2', text: 'b', completed: false },
      { id: '3', text: 'c', completed: false },
    ];
    render(<Stats todos={todos} />);
    expect(screen.getByText('Всего задач: 3')).toBeInTheDocument();
    expect(screen.getByText('Активных: 2')).toBeInTheDocument();
    expect(screen.getByText('Завершённых: 1')).toBeInTheDocument();
  });

  it('для пустого списка везде нули', () => {
    render(<Stats todos={[]} />);
    expect(screen.getByText('Всего задач: 0')).toBeInTheDocument();
    expect(screen.getByText('Активных: 0')).toBeInTheDocument();
    expect(screen.getByText('Завершённых: 0')).toBeInTheDocument();
  });
});
