
import TodoItem from './TodoItem';
import { memo } from 'react';

function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <p>Пока задач нет</p>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default memo(TodoList);