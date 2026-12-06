import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { validateTransaction, readJson, TRANSACTION_SELECT } from '@/lib/validate';

export const dynamic = 'force-dynamic';

// GET /api/transactions?category_id=&type=&from=&to=  — фильтрация в SQL (WHERE)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category_id = searchParams.get('category_id');
    const type = searchParams.get('type');
    const from = searchParams.get('from');
    const to = searchParams.get('to');

    const where = [];
    const params = [];
    if (category_id) { where.push('t.category_id = ?'); params.push(category_id); }
    if (type)        { where.push('c.type = ?');        params.push(type); }
    if (from)        { where.push('t.date >= ?');       params.push(from); }
    if (to)          { where.push('t.date <= ?');       params.push(to); }

    const sql =
      TRANSACTION_SELECT +
      (where.length ? ' WHERE ' + where.join(' AND ') : '') +
      ' ORDER BY t.date DESC, t.id DESC';

    return NextResponse.json(db.prepare(sql).all(...params));
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось получить операции: ' + e.message }, { status: 500 });
  }
}

// POST /api/transactions
export async function POST(request) {
  try {
    const body = await readJson(request);
    const err = validateTransaction(body);
    if (err) return NextResponse.json({ error: err }, { status: 400 });

    const { amount, category_id, date, comment } = body;
    const info = db
      .prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
      .run(amount, category_id, date, comment || null);

    const created = db.prepare(TRANSACTION_SELECT + ' WHERE t.id = ?').get(info.lastInsertRowid);
    return NextResponse.json(created, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось создать операцию: ' + e.message }, { status: 500 });
  }
}
