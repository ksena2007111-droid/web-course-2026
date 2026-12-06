import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { validateTransaction, readJson, TRANSACTION_SELECT } from '@/lib/validate';

export const dynamic = 'force-dynamic';

// В Next.js 15 params — это Promise, поэтому await
async function getId(params) {
  const { id } = await params;
  const n = Number(id);
  return Number.isInteger(n) ? n : null;
}

// GET /api/transactions/:id
export async function GET(request, { params }) {
  try {
    const id = await getId(params);
    const tx = id === null ? null : db.prepare(TRANSACTION_SELECT + ' WHERE t.id = ?').get(id);
    if (!tx) return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
    return NextResponse.json(tx);
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось получить операцию: ' + e.message }, { status: 500 });
  }
}

// PUT /api/transactions/:id
export async function PUT(request, { params }) {
  try {
    const id = await getId(params);
    const exists = id === null ? null : db.prepare('SELECT id FROM transactions WHERE id = ?').get(id);
    if (!exists) return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });

    const body = await readJson(request);
    const err = validateTransaction(body);
    if (err) return NextResponse.json({ error: err }, { status: 400 });

    const { amount, category_id, date, comment } = body;
    db.prepare(
      'UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?'
    ).run(amount, category_id, date, comment || null, id);

    return NextResponse.json(db.prepare(TRANSACTION_SELECT + ' WHERE t.id = ?').get(id));
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось обновить операцию: ' + e.message }, { status: 500 });
  }
}

// DELETE /api/transactions/:id
export async function DELETE(request, { params }) {
  try {
    const id = await getId(params);
    const info = id === null ? { changes: 0 } : db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
    if (info.changes === 0) return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось удалить операцию: ' + e.message }, { status: 500 });
  }
}
