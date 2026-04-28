## Summary

- Продолжена предыдущая лабораторная в новой папке `lab9` на основе Docker-версии REST API.
- Хранилище данных переведено с in-memory на PostgreSQL через Prisma ORM.
- Добавлены схема `prisma/schema.prisma`, Prisma Client и миграция для таблиц `users`, `posts`, `comments`.
- Контроллеры и сервисы переведены на асинхронную работу с базой данных.
- Docker-конфигурация обновлена: приложение выполняет `prisma migrate deploy` при старте и использует `DATABASE_URL`.
- Обновлены `README.md` и `DEFENSE_GUIDE.md` с инструкциями по миграциям, запуску и защите лабораторной.

## Test plan

- [x] `npm install`
- [x] `npx eslint --ext .ts src/`
- [x] `npx tsc -p tsconfig.json`
- [x] `npx prisma migrate dev --name init`
- [x] `docker compose up --build`
- [x] Проверить доступность `http://localhost:4000`
- [x] Проверить доступность `http://localhost:5050`
- [x] Создать пользователя через `POST /users` и убедиться, что запись сохраняется после рестарта `app`
- [x] Проверить наличие сети `lab9_app-network`
- [x] Проверить наличие volume для PostgreSQL и pgAdmin
