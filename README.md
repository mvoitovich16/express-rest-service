# Лабораторная 8. Docker basics

Это продолжение `lab7`: к уже существующему REST API на TypeScript добавлена Docker-конфигурация для запуска приложения, PostgreSQL и pgAdmin.

## Что сделано

- Создана отдельная папка `lab8` на основе прошлой лабораторной
- Добавлен `.dockerignore` для исключения лишних файлов из Docker build context
- Создан `Dockerfile` для Express-приложения на `node:18-alpine`
- Создан `Dockerfile.postgres` для PostgreSQL на `postgres:16-alpine`
- Создан `docker-compose.yml` для запуска:
  - Express-приложения
  - PostgreSQL
  - pgAdmin
- Для связи контейнеров настроена отдельная user-defined сеть `app-network`
- Для автоматического перезапуска у всех сервисов указан `restart: always`
- Логи приложения сохраняются в volume через монтирование `./logs:/usr/src/app/logs`
- Данные PostgreSQL и pgAdmin сохраняются в named volumes:
  - `postgres-data`
  - `pgadmin-data`
- Для разработки приложение в контейнере автоматически перезапускается при изменении файлов в `src`

## Как запустить

```cmd
cd C:\Users\User\Desktop\nodeJS\lab8
docker compose up --build
```

После запуска будут доступны:

- приложение: `http://localhost:4000`
- pgAdmin: `http://localhost:5050`
- PostgreSQL: порт `5432`

## Проверки для защиты

```cmd
npm run lint
npm run build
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

## Переменные окружения

Основные переменные лежат в `.env`:

- `PORT=4000`
- `POSTGRES_HOST=postgres`
- `POSTGRES_PORT=5432`
- `POSTGRES_DB=blog_db`
- `POSTGRES_USER=postgres`
- `POSTGRES_PASSWORD=postgres`
- `PGADMIN_DEFAULT_EMAIL=admin@example.com`
- `PGADMIN_DEFAULT_PASSWORD=admin`
