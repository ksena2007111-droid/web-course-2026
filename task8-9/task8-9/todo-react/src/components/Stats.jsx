
import { memo } from 'react';

function Stats({ todos }) {
  const activeCount = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <div className="stats">
      <p>Всего задач: {todos.length}</p>
      <p>Активных: {activeCount}</p>
      <p>Завершённых: {completedCount}</p>
    </div>
  );
}

export default memo(Stats);