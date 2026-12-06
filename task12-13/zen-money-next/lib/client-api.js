// Функции запросов к собственному API (относительные пути: тот же проект, тот же порт)
async function request(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  let data = null;
  try { data = await res.json(); } catch { /* пустое тело */ }
  if (!res.ok) throw new Error((data && data.error) || `Ошибка ${res.status}`);
  return data;
}

export const getCategories = () => request('/api/categories');

export const createCategory = (c) =>
  request('/api/categories', { method: 'POST', body: JSON.stringify(c) });

export function getTransactions(filters = {}) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(filters)) if (v) params.set(k, v);
  const qs = params.toString();
  return request('/api/transactions' + (qs ? `?${qs}` : ''));
}

export const getTransaction = (id) => request(`/api/transactions/${id}`);

export const createTransaction = (tx) =>
  request('/api/transactions', { method: 'POST', body: JSON.stringify(tx) });

export const updateTransaction = (id, tx) =>
  request(`/api/transactions/${id}`, { method: 'PUT', body: JSON.stringify(tx) });

export const deleteTransaction = (id) =>
  request(`/api/transactions/${id}`, { method: 'DELETE' });
