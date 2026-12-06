
import { useState } from 'react';
import { memo } from 'react';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [completed, setCompleted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedText = text.trim();

    if (!trimmedText) {
      return;
    }

    onAdd(trimmedText, completed);

    setText('');
    setCompleted(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Введите задачу..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={completed}
          onChange={(event) => setCompleted(event.target.checked)}
        />
        Выполнена сразу
      </label>

      <button type="submit">Добавить</button>
    </form>
  );
}

export default memo(TodoForm);