'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCategories, getTransactions, deleteTransaction } from '@/lib/client-api';

const emptyFilters = { category_id: '', type: '', from: '', to: '' };

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState(emptyFilters);
  const [error, setError] = useState('');

  useEffect(() => {
    getCategories().then(setCategories).catch((e) => setError(e.message));
  }, []);

  // Фильтры уходят на сервер query-параметрами, фильтрует SQL
  async function load(f = filters) {
    try {
      setTransactions(await getTransactions(f));
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  async function remove(id) {
    if (!confirm('Удалить операцию?')) return;
    try {
      await deleteTransaction(id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const setFilter = (key) => (e) => setFilters({ ...filters, [key]: e.target.value });

  return (
    <>
      <h1>Zen-Money</h1>
      {error && <div className="error">{error}</div>}

      <section className="summary">
        <div>Доходы: <b className="income">{income.toFixed(2)}</b></div>
        <div>Расходы: <b className="expense">{expense.toFixed(2)}</b></div>
        <div>Баланс: <b>{(income - expense).toFixed(2)}</b></div>
      </section>

      <section className="card">
        <div className="filters">
          <select value={filters.category_id} onChange={setFilter('category_id')}>
            <option value="">Все категории</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={filters.type} onChange={setFilter('type')}>
            <option value="">Все типы</option>
            <option value="income">Доходы</option>
            <option value="expense">Расходы</option>
          </select>
          <label>с <input type="date" value={filters.from} onChange={setFilter('from')} /></label>
          <label>по <input type="date" value={filters.to} onChange={setFilter('to')} /></label>
          <button type="button" onClick={() => setFilters(emptyFilters)}>Сбросить</button>
        </div>
      </section>

      {transactions.length === 0 && <p>Операций нет</p>}
      {transactions.map((tx) => (
        <div key={tx.id} className={`tx ${tx.type}`}>
          <Link href={`/transaction/${tx.id}`}>
            <b>{tx.category_name}</b>
            <small>{tx.date}{tx.comment ? ` · ${tx.comment}` : ''}</small>
          </Link>
          <div className="actions">
            <span className={`amount ${tx.type}`}>{tx.type === 'income' ? '+' : '−'}{tx.amount}</span>
            <Link href={`/transaction/${tx.id}`}>Подробнее</Link>
            <button onClick={() => remove(tx.id)}>🗑️</button>
          </div>
        </div>
      ))}
    </>
  );
}
