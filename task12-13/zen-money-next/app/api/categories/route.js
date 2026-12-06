import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { readJson } from '@/lib/validate';

export const dynamic = 'force-dynamic';

// GET /api/categories
export async function GET() {
  try {
    const rows = db.prepare('SELECT * FROM categories ORDER BY id').all();
    return NextResponse.json(rows);
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось получить категории: ' + e.message }, { status: 500 });
  }
}

// POST /api/categories
export async function POST(request) {
  try {
    const body = await readJson(request);
    if (!body) return NextResponse.json({ error: 'Некорректный JSON' }, { status: 400 });

    const { name, type } = body;
    if (typeof name !== 'string' || !name.trim()) {
      return NextResponse.json({ error: 'name обязателен' }, { status: 400 });
    }
    if (!['income', 'expense'].includes(type)) {
      return NextResponse.json({ error: "type должен быть 'income' или 'expense'" }, { status: 400 });
    }

    const info = db
      .prepare('INSERT INTO categories (name, type) VALUES (?, ?)')
      .run(name.trim(), type);
    return NextResponse.json({ id: Number(info.lastInsertRowid), name: name.trim(), type }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: 'Не удалось создать категорию: ' + e.message }, { status: 500 });
  }
}
