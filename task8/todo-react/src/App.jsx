
import {
  useState,
  useEffect,
  useMemo,
  useCallback
} from 'react';

import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Filters from './components/Filters';
import Stats from './components/Stats';
import './App.css';

function App() {
  // Загружаем задачи из localStorage
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('default');

  // Сохраняем задачи при изменении массива
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Добавление задачи
  const addTodo = useCallback((text, completed) => {
    const newTodo = {
      id: crypto.randomUUID(),
      text,
      completed,
      createdAt: Date.now()
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }, []);

  // Изменение статуса задачи
  const toggleTodo = useCallback((id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }, []);

  // Удаление задачи
  const deleteTodo = useCallback((id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  }, []);

  // Фильтрация и сортировка задач
  const filteredTodos = useMemo(() => {
    let result = todos.filter((todo) => {
      if (filter === 'active') {
        return !todo.completed;
      }

      if (filter === 'completed') {
        return todo.completed;
      }

      return true;
    });

    if (sort === 'alphabet') {
      result.sort((a, b) =>
        a.text.localeCompare(b.text, 'ru')
      );
    }

    if (sort === 'newest') {
      result.sort((a, b) => b.createdAt - a.createdAt);
    }

    if (sort === 'oldest') {
      result.sort((a, b) => a.createdAt - b.createdAt);
    }

    return result;
  }, [todos, filter, sort]);

  return (
    <div className="app">
      <h1>Мой список задач</h1>

      <TodoForm onAdd={addTodo} />

      <Filters
        filter={filter}
        onFilterChange={setFilter}
      />

      <div className="sorting">
        <label htmlFor="sort">Сортировка:</label>

        <select
          id="sort"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="alphabet">По алфавиту А–Я</option>
          <option value="newest">Сначала новые</option>
          <option value="oldest">Сначала старые</option>
        </select>
      </div>

      <Stats todos={todos} />

      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
}

export default App;
