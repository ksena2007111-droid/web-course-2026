
import { memo } from 'react';

function Filters({ filter, onFilterChange }) {
  return (
    <div className="filters">
      <button
        className={filter === 'all' ? 'active' : ''}
        onClick={() => onFilterChange('all')}
      >
        Все
      </button>

      <button
        className={filter === 'active' ? 'active' : ''}
        onClick={() => onFilterChange('active')}
      >
        Активные
      </button>

      <button
        className={filter === 'completed' ? 'active' : ''}
        onClick={() => onFilterChange('completed')}
      >
        Завершённые
      </button>
    </div>
  );
}

export default memo(Filters);