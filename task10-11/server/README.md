# Zen-Money — сервер

## Установка и запуск
```bash
cd server
npm install
npm start        # или: node server.js
```
Сервер слушает `http://localhost:3001`.

База `database.sqlite` создаётся **автоматически** при первом запуске
(таблицы `categories` и `transactions`, плюс стартовые категории «Еда», «Транспорт», «Зарплата»).

## Роуты
| Метод | Роут | Описание |
|---|---|---|
| GET | /categories | все категории |
| POST | /categories | создать категорию `{name, type}` |
| GET | /transactions | список; фильтры `?category_id=&type=&from=&to=` (SQL WHERE) |
| POST | /transactions | создать `{amount, category_id, date, comment}` |
| PUT | /transactions/:id | обновить |
| DELETE | /transactions/:id | удалить |

## Проверка через curl (логи запросов)
```
$ curl http://localhost:3001/categories
[{"id":1,"name":"Еда","type":"expense"},{"id":2,"name":"Транспорт","type":"expense"},{"id":3,"name":"Зарплата","type":"income"}] [HTTP 200]

$ curl -X POST http://localhost:3001/categories -H Content-Type: application/json -d {"name":"Кафе","type":"expense"}
{"id":4,"name":"Кафе","type":"expense"} [HTTP 201]

$ curl -X POST http://localhost:3001/transactions -H Content-Type: application/json -d {"amount":250,"category_id":1,"date":"2026-01-10","comment":"обед"}
{"id":1,"amount":250,"category_id":1,"date":"2026-01-10","comment":"обед","category_name":"Еда","type":"expense"} [HTTP 201]

$ curl -X POST http://localhost:3001/transactions -H Content-Type: application/json -d {"amount":50000,"category_id":3,"date":"2026-01-15"}
{"id":2,"amount":50000,"category_id":3,"date":"2026-01-15","comment":null,"category_name":"Зарплата","type":"income"} [HTTP 201]

$ curl -X POST http://localhost:3001/transactions -H Content-Type: application/json -d {"amount":-5,"category_id":1,"date":"2026-01-10"}
{"error":"amount должен быть числом больше 0"} [HTTP 400]

$ curl http://localhost:3001/transactions?type=expense&from=2026-01-01
[{"id":1,"amount":250,"category_id":1,"date":"2026-01-10","comment":"обед","category_name":"Еда","type":"expense"}] [HTTP 200]

$ curl -X PUT http://localhost:3001/transactions/1 -H Content-Type: application/json -d {"amount":300,"category_id":1,"date":"2026-01-10","comment":"ужин"}
{"id":1,"amount":300,"category_id":1,"date":"2026-01-10","comment":"ужин","category_name":"Еда","type":"expense"} [HTTP 200]

$ curl -X DELETE http://localhost:3001/transactions/1
{"success":true} [HTTP 200]

$ curl -X DELETE http://localhost:3001/transactions/999
{"error":"Операция не найдена"} [HTTP 404]

```
