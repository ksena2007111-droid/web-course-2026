'use client';

import { useState } from 'react';
import { createCategory } from '@/lib/client-api';

export default function CategoryForm({ onCreated }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return setError('Введите название категории');
    try {
      await createCategory({ name: name.trim(), type });
      setName('');
      setError('');
      onCreated();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Название" value={name} onChange={(e) => setName(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Расход</option>
          <option value="income">Доход</option>
        </select>
        <button type="submit">Создать</button>
      </form>
    </>
  );
}
