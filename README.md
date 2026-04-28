# Лабораторная 7. Logging & Error Handling

Это продолжение `lab6`: к уже существующему REST API на TypeScript добавлено логирование и обработка ошибок.

## Что сделано

- Создана отдельная папка `lab7` на основе прошлой лабораторной
- Добавлен единый модуль логирования `src/common/logger.ts`
- Все запросы логируются с `url`, query-параметрами, `body` и `status code`
- Необработанные ошибки Express логируются и возвращают ответ `500 Internal Server Error`
- Добавлены обработчики `uncaughtException` и `unhandledRejection`
- Логи пишутся в файлы:
  - `logs/app.log` - общие логи приложения
  - `logs/error.log` - ошибки
- Хранилище данных осталось in-memory

## Как запустить

```cmd
cd C:\Users\User\Desktop\nodeJS\lab7
npm install
npm run build
npm start
```

Для разработки:

```cmd
npm run dev
```

## Проверки для защиты

```cmd
npm run lint
npm run build
```

## Как проверить логирование запросов

После запуска сервера можно выполнить, например:

```cmd
curl http://localhost:4000/posts?userId=test
curl -X POST http://localhost:4000/users ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Ivan\",\"email\":\"ivan@example.com\",\"password\":\"secret\",\"salt\":\"salt\"}"
```

После этого появятся записи в `logs/app.log`.

## Как проверить обработку ошибок процесса

Для проверки `uncaughtException`:

```ts
throw new Error('Oops!');
```

Для проверки `unhandledRejection`:

```ts
Promise.reject(new Error('Oops!'));
```

Эти строки нужно временно добавить в `src/server.ts` после `registerProcessErrorHandlers();`, запустить приложение и посмотреть записи в `logs/error.log`.
