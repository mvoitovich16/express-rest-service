# Лабораторная 9. PostgreSQL & Prisma

Это продолжение `lab8`: к уже существующему REST API на TypeScript подключена PostgreSQL через Prisma с миграциями.

## Что сделано

- Создана отдельная папка `lab9` на основе прошлой лабораторной
- Хранилище данных переведено с in-memory на PostgreSQL
- Для работы с базой используется Prisma ORM
- Добавлен `prisma/schema.prisma` с моделями:
  - `User`
  - `Post`
  - `Comment`
- Добавлена миграция Prisma для создания таблиц и связей между сущностями
- Приложение подключается к базе через `DATABASE_URL` из `.env`
- При запуске контейнера автоматически выполняются миграции `prisma migrate deploy`
- Связи в базе настроены с каскадным удалением:
  - удаление `User` удаляет связанные `Post` и `Comment`
  - удаление `Post` удаляет связанные `Comment`
- Docker-конфигурация из прошлой лабораторной сохранена

## Как запустить

```cmd
cd C:\Users\User\Desktop\nodeJS\lab9
docker compose up --build
```

После запуска будут доступны:

- приложение: `http://localhost:4000`
- pgAdmin: `http://localhost:5050`
- PostgreSQL: порт `5432`

## Как запускать миграции

Локально:

```cmd
cd C:\Users\User\Desktop\nodeJS\lab9
npx prisma migrate dev
```

В Docker migrations выполняются автоматически при старте контейнера `app`.

## Проверки для защиты

```cmd
npx eslint --ext .ts src/
npx tsc -p tsconfig.json
```

Подробный сценарий защиты для показа преподавателю лежит в `DEFENSE_GUIDE.md`.

## Как остановить контейнеры

```cmd
docker compose down
```

Если нужно удалить контейнеры вместе с volume:

```cmd
docker compose down -v
```

## Какие файлы относятся к Docker

- `Dockerfile` - образ Express-приложения
- `Dockerfile.postgres` - образ PostgreSQL
- `docker-compose.yml` - запуск всех сервисов
- `.dockerignore` - игнорируемые Docker файлы

## Какие файлы относятся к базе данных

- `prisma/schema.prisma` - схема Prisma
- `prisma/migrations` - SQL-миграции Prisma
- `src/common/prisma.ts` - инициализация Prisma Client

## Переменные окружения

Основные переменные лежат в `.env`:

- `PORT=4000`
- `POSTGRES_HOST=localhost`
- `POSTGRES_PORT=5432`
- `POSTGRES_DB=blog_db`
- `POSTGRES_USER=postgres`
- `POSTGRES_PASSWORD=postgres`
- `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/blog_db?schema=public`
- `PGADMIN_DEFAULT_EMAIL=admin@example.com`
- `PGADMIN_DEFAULT_PASSWORD=admin`
