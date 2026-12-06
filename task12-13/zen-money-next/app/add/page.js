'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import TransactionForm from '@/components/TransactionForm';
import CategoryForm from '@/components/CategoryForm';

export default function AddPage() {
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <>
      <h1>Новая операция</h1>
      <section className="card">
        <TransactionForm refreshKey={refreshKey} onSaved={() => router.push('/')} />
      </section>

      <h2>Новая категория</h2>
      <section className="card">
        <CategoryForm onCreated={() => setRefreshKey((k) => k + 1)} />
      </section>
    </>
  );
}
