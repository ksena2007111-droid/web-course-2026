'use client';

import { useEffect, useState } from 'react';
import { getCategories, createTransaction, updateTransaction } from '@/lib/client-api';

// initial — операция для редактирования (если не передана — создаём новую)
export default function TransactionForm({ initial, onSaved, refreshKey = 0 }) {
  const [categories, setCategories] = useState([]);
  const [type, setType] = useState(initial?.type || 'expense');
  const [categoryId, setCategoryId] = useState(initial?.category_id || '');
  const [amount, setAmount] = useState(initial?.amount ?? '');
  const [date, setDate] = useState(initial?.date || '');
  const [comment, setComment] = useState(initial?.comment || '');
  const [error, setError] = useState('');

  useEffect(() => {
    getCategories().then(setCategories).catch((e) => setError(e.message));
  }, [refreshKey]);

  const visible = categories.filter((c) => c.type === type);

  // если выбранная категория не подходит под тип — берём первую подходящую
  useEffect(() => {
    if (visible.length && !visible.some((c) => c.id === Number(categoryId))) {
      setCategoryId(visible[0].id);
    }
  }, [type, categories]); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSubmit(e) {
    e.preventDefault();
    // клиентская валидация (для UX; сервер проверяет всё повторно)
    if (!amount || Number(amount) <= 0) return setError('Введите сумму больше 0');
    if (!categoryId) return setError('Выберите категорию');
    if (!date) return setError('Укажите дату');

    const tx = {
      amount: Number(amount),
      category_id: Number(categoryId),
      date,
      comment: comment.trim(),
    };
    try {
      const saved = initial ? await updateTransaction(initial.id, tx) : await createTransaction(tx);
      setError('');
      onSaved(saved);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input type="number" step="0.01" placeholder="Сумма" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Расход</option>
          <option value="income">Доход</option>
        </select>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          {visible.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="text" placeholder="Комментарий" value={comment} onChange={(e) => setComment(e.target.value)} />
        <button type="submit">{initial ? 'Сохранить' : 'Добавить'}</button>
      </form>
    </>
  );
}
