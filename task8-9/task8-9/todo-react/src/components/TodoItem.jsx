import { memo } from 'react';
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        <span
          style={{
            textDecoration: todo.completed
              ? 'line-through'
              : 'none'
          }}
        >
          {todo.text}
        </span>
      </label>

      <button onClick={() => onDelete(todo.id)}>
        Удалить
      </button>
    </li>
  );
}

export default memo(TodoItem);