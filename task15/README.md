# Лабораторная работа №15. Todo-list на Angular

Todo-list из лабораторной №8–9 (React), переписанный на Angular.

## Запуск
```bash
npm install
npm start        # ng serve, откроется http://localhost:4200
npm test         # тесты (14 штук)
```

## Структура
- `src/app/app.ts` — компонент `App` (`@Component`): свойства, методы, обработчики
- `src/app/app.html` — шаблон: `[(ngModel)]`, `*ngFor`, `*ngIf`
- `src/app/todo.service.ts` — сервис `TodoService` (`@Injectable`): хранение задач, фильтрация, сортировка, localStorage
- `src/app/*.spec.ts` — тесты сервиса и компонента

## Что использовано
- `[(ngModel)]` (подключён `FormsModule`) — поле ввода, чекбокс «Выполнена сразу» и выбор сортировки;
- `*ngFor` — кнопки фильтров и список задач;
- `*ngIf` — сообщение об ошибке, «Пока задач нет», показ списка;
- Dependency Injection — `TodoService` внедряется в компонент через конструктор.

## Angular и React в моём проекте
ЗАПОЛНИТЕ_СВОИМИ_СЛОВАМИ (2–4 предложения)
