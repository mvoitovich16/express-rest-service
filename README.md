# Лабораторная 10. Authentication & JWT

Это продолжение `lab9`: к уже существующему REST API на TypeScript добавлена аутентификация через JWT.

## Что сделано

- Создана отдельная папка `lab10` на основе прошлой лабораторной
- Добавлена сущность `Admin` в Prisma schema и миграциях
- При старте сервиса в БД автоматически создается администратор:
  - `login: admin`
  - `password: admin`
- Добавлен `POST /login`, который принимает JSON с `login` и `password`
- В ответе `/login` возвращается JWT:
  - `{ "token": "<jwt_token>" }`
- В payload JWT содержатся:
  - `id`
  - `login`
- Добавлены middleware для проверки:
  - наличия и формата `Authorization: Bearer <token>` с ответом `401`
  - существования админа из JWT в БД с ответом `403`
- Все роуты, кроме `/` и `/login`, требуют аутентификацию
- При `POST /users` пароль пользователя хешируется через `bcrypt` до сохранения в БД
- Логи запросов маскируют чувствительные поля вроде `password` и `token`
- Docker-конфигурация и Prisma-механизм миграций сохранены

## Как запустить

```cmd
cd C:\Users\User\Desktop\nodeJS\lab10
docker compose up --build
```

После запуска будут доступны:

- приложение: `http://localhost:4000`
- pgAdmin: `http://localhost:5050`
- PostgreSQL: порт `5432`

## Как запускать миграции

Локально:

```cmd
cd C:\Users\User\Desktop\nodeJS\lab10
npx prisma migrate dev
```

В Docker migrations выполняются автоматически при старте контейнера `app`.

## Как получить JWT

```cmd
curl -X POST http://localhost:4000/login ^
  -H "Content-Type: application/json" ^
  -d "{\"login\":\"admin\",\"password\":\"admin\"}"
```

В ответе придет:

```json
{"token":"<jwt_token>"}
```

## Как отправлять защищенные запросы

Пример для Windows `cmd`:

```cmd
curl http://localhost:4000/users ^
  -H "Authorization: Bearer <jwt_token>"
```

Все маршруты, кроме `/` и `/login`, требуют Bearer JWT.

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

## Какие файлы относятся к auth

- `src/common/auth.ts` - хеширование паролей и работа с JWT
- `src/common/auth.middleware.ts` - проверка Bearer JWT и авторизация
- `src/resources/auth/auth.controller.ts` - логика `/login`
- `src/resources/auth/auth.router.ts` - роут `/login`
- `src/resources/admins` - работа с администратором

## Переменные окружения

Основные переменные лежат в `.env`:

- `PORT=4000`
- `POSTGRES_HOST=localhost`
- `POSTGRES_PORT=5432`
- `POSTGRES_DB=blog_db`
- `POSTGRES_USER=postgres`
- `POSTGRES_PASSWORD=postgres`
- `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/blog_db?schema=public`
- `JWT_SECRET_KEY=secret-key`
- `PGADMIN_DEFAULT_EMAIL=admin@example.com`
- `PGADMIN_DEFAULT_PASSWORD=admin`
