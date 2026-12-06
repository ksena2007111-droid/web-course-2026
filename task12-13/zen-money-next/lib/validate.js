import db from '@/lib/db';

// Серверная валидация операции. Возвращает текст ошибки или null
export function validateTransaction(body) {
  if (!body || typeof body !== 'object') return 'Тело запроса должно быть JSON-объектом';
  const { amount, category_id, date } = body;

  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
    return 'amount должен быть числом больше 0';
  }
  const cat = db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
  if (!cat) return 'Категории с таким category_id не существует';

  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return 'date должна быть в формате YYYY-MM-DD';
  }
  return null;
}

// Безопасно прочитать JSON из тела запроса
export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export const TRANSACTION_SELECT = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment,
         c.name AS category_name, c.type AS type
  FROM transactions t
  JOIN categories c ON c.id = t.category_id
`;
