import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Filters from '@todo/components/Filters';

describe('Filters', () => {
  it('клики по кнопкам вызывают onFilterChange с нужным значением', async () => {
    const onFilterChange = vi.fn();
    render(<Filters filter="all" onFilterChange={onFilterChange} />);

    await userEvent.click(screen.getByRole('button', { name: 'Активные' }));
    await userEvent.click(screen.getByRole('button', { name: 'Завершённые' }));
    await userEvent.click(screen.getByRole('button', { name: 'Все' }));

    expect(onFilterChange.mock.calls).toEqual([['active'], ['completed'], ['all']]);
  });

  it('подсвечивает (класс active) только текущий фильтр', () => {
    render(<Filters filter="completed" onFilterChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Завершённые' })).toHaveClass('active');
    expect(screen.getByRole('button', { name: 'Все' })).not.toHaveClass('active');
    expect(screen.getByRole('button', { name: 'Активные' })).not.toHaveClass('active');
  });
});
