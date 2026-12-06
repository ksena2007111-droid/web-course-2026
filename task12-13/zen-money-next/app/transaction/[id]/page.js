'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { getTransaction, deleteTransaction } from '@/lib/client-api';
import TransactionForm from '@/components/TransactionForm';

export default function TransactionPage() {
  const { id } = useParams(); // id из URL /transaction/[id]
  const router = useRouter();
  const [tx, setTx] = useState(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getTransaction(id).then(setTx).catch((e) => setError(e.message));
  }, [id]);

  async function remove() {
    if (!confirm('Удалить операцию?')) return;
    try {
      await deleteTransaction(id);
      router.push('/');
    } catch (e) {
      setError(e.message);
    }
  }

  if (error) {
    return (
      <>
        <div className="error">{error}</div>
        <Link href="/">← К списку</Link>
      </>
    );
  }
  if (!tx) return <p>Загрузка...</p>;

  return (
    <>
      <p><Link href="/">← К списку</Link></p>
      <h1>Операция №{tx.id}</h1>

      {editing ? (
        <section className="card">
          <TransactionForm
            initial={tx}
            onSaved={(saved) => { setTx(saved); setEditing(false); }}
          />
          <p><button onClick={() => setEditing(false)}>Отмена</button></p>
        </section>
      ) : (
        <section className="card">
          <p>Тип: <b className={tx.type}>{tx.type === 'income' ? 'Доход' : 'Расход'}</b></p>
          <p>Категория: <b>{tx.category_name}</b></p>
          <p>Сумма: <b className={tx.type}>{tx.amount}</b></p>
          <p>Дата: <b>{tx.date}</b></p>
          <p>Комментарий: {tx.comment || '—'}</p>
          <div className="actions">
            <button onClick={() => setEditing(true)}>✏️ Редактировать</button>
            <button onClick={remove}>🗑️ Удалить</button>
          </div>
        </section>
      )}
    </>
  );
}
