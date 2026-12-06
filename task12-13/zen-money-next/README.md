# Zen-Money на Next.js

Учёт доходов и расходов. Next.js (App Router) + собственные API routes + SQLite (better-sqlite3).

## Запуск локально
```bash
npm install
npm run dev
```
Открыть http://localhost:3000. База `database.sqlite` создаётся автоматически
при первом обращении к API (таблицы + стартовые категории «Еда», «Транспорт», «Зарплата»).

## Структура
- `app/page.js` — список операций, фильтры, сводка
- `app/add/page.js` — форма добавления операции и категории
- `app/transaction/[id]/page.js` — динамический роут: детали, редактирование, удаление
- `app/api/categories/route.js` — GET, POST
- `app/api/transactions/route.js` — GET (фильтры через searchParams → SQL WHERE), POST
- `app/api/transactions/[id]/route.js` — GET, PUT, DELETE
- `lib/db.js` — единственное подключение к SQLite для всех route handlers
- `lib/validate.js` — серверная валидация

## CSR, SSR и SSG в моём проекте
ЗАПОЛНИТЕ_СВОИМИ_СЛОВАМИ

## API routes в Next.js и Express-сервер из лабораторной №10–11
ЗАПОЛНИТЕ_СВОИМИ_СЛОВАМИ

## Деплой на Vercel
ССЫЛКА_НА_ДЕПЛОЙ

### Наблюдения про SQLite на Vercel
ЗАПОЛНИТЕ_ПОСЛЕ_ДЕПЛОЯ
