# Как очень просто защитить лабораторную 9

## 1) Что сказать в начале

"Это продолжение прошлой лабораторной с REST API на Express и TypeScript.  
В этой лабораторной я подключил PostgreSQL через Prisma ORM.  
Данные больше не хранятся в памяти, теперь они сохраняются в базе данных.  
Для создания таблиц используются миграции Prisma.  
Запуск приложения по-прежнему идет через Docker вместе с PostgreSQL и pgAdmin."

## 2) Что показать в проекте за 20 секунд

Покажи и коротко прокомментируй:

- `prisma/schema.prisma` - схема базы данных
- `prisma/migrations` - миграции
- `src/common/prisma.ts` - подключение Prisma Client
- `docker-compose.yml` - запуск `app`, `postgres`, `pgadmin`
- `README.md` - инструкция по запуску

## 3) Что важно проговорить по требованиям

Скажи:

- источником данных теперь является PostgreSQL
- работа с БД идет через Prisma ORM
- таблицы создаются миграциями
- строка подключения хранится в `.env`
- приложение стартует в Docker и при запуске выполняет миграции автоматически
- данные PostgreSQL лежат в `postgres-data`
- данные pgAdmin лежат в `pgadmin-data`

## 4) Как запускать

В терминале:

```cmd
cd C:\Users\User\Desktop\nodeJS\lab9
docker compose up --build
```

Что сказать:

"Эта команда собирает образы и запускает три контейнера: приложение, PostgreSQL и pgAdmin.  
При старте приложения автоматически выполняются Prisma migrations."

## 5) Что должно открываться после старта

После запуска покажи:

- `http://localhost:4000` - Express-приложение
- `http://localhost:5050` - pgAdmin

Если нужно сказать словами:

"Приложение доступно на 4000 порту, pgAdmin на 5050, PostgreSQL внутри compose работает на 5432."

## 6) Как показать, что compose запускает несколько сервисов

В терминале:

```cmd
docker compose ps
```

Ожидаемо должны быть видны:

- `lab9-app`
- `lab9-postgres`
- `lab9-pgadmin`

## 7) Как показать сеть

В терминале:

```cmd
docker network ls
docker network inspect lab9_app-network
```

Что сказать:

"Я использую отдельную пользовательскую сеть `app-network`, а не default bridge.  
Через неё приложение, база и pgAdmin видят друг друга по именам сервисов."

## 8) Как показать volumes

В терминале:

```cmd
docker volume ls
```

Должны быть видны volumes:

- `lab9_postgres-data`
- `lab9_pgadmin-data`

Что сказать:

"Данные базы и pgAdmin сохраняются в volumes, поэтому не теряются при пересоздании контейнеров."

## 9) Как показать, что данные реально идут в PostgreSQL

В другом окне терминала создай пользователя:

```cmd
curl -s -X POST http://localhost:4000/users -H "Content-Type: application/json" -d "{\"email\":\"user1@example.com\",\"name\":\"User One\",\"password\":\"pass123\",\"salt\":\"salt123\"}"
```

Потом получи всех пользователей:

```cmd
curl -s http://localhost:4000/users
```

Что сказать:

"Теперь данные создаются не в массиве в памяти, а в PostgreSQL.  
Если приложение перезапустить, записи останутся, потому что база хранится в volume."

## 10) Как показать миграции

Покажи файлы:

- `prisma/schema.prisma`
- `prisma/migrations/.../migration.sql`

Что сказать:

"Схема описана в Prisma, а таблицы создаются миграциями.  
При старте контейнера приложения выполняется `prisma migrate deploy`."

## 11) Как показать автоперезапуск приложения при изменении `src`

Оставь `docker compose up --build` запущенным.  
Потом измени любой текст в `src/app.ts` или в ответе для `/`.

Например, было:

```ts
res.send('Service is running!');
```

Можно временно сделать:

```ts
res.send('Service is running from Docker!');
```

Сохрани файл и покажи, что контейнер приложения перезапускается автоматически.

Потом открой:

```cmd
http://localhost:4000
```

И покажи новый ответ.

После показа верни строку как была.

## 12) Как показать логи

В другом окне терминала:

```cmd
curl http://localhost:4000/posts?userId=test
```

Потом покажи файл:

- `logs/app.log`

Что сказать:

"Логи сохраняются вне контейнера, в папке проекта, поэтому они не теряются вместе с контейнером."

## 13) Как показать pgAdmin

Открой:

```cmd
http://localhost:5050
```

Логин:

- email: `admin@example.com`
- password: `admin`

Если попросят добавить сервер в pgAdmin, используй:

- Host name: `postgres`
- Port: `5432`
- Username: `postgres`
- Password: `postgres`
- Database: `blog_db`

## 14) Как показать restart policy

Открой `docker-compose.yml` и покажи, что у сервисов стоит:

```yml
restart: always
```

Скажи:

"Если контейнер падает, Docker автоматически пытается поднять его снова."

## 15) Если Docker Desktop не стартует

Если вдруг на защите Docker не запустится, сначала проверь:

```cmd
docker info
```

Если там ошибка по daemon, обычно помогает:

- запустить Docker Desktop вручную
- дождаться полной загрузки
- проверить, что установлен WSL2

После этого снова выполнить:

```cmd
docker compose up --build
```

## 16) Финальная проверка

Покажи:

```cmd
cd C:\Users\User\Desktop\nodeJS\lab9
npm install
npx eslint --ext .ts src/
npx tsc -p tsconfig.json
```

И скажи в конце:

"TypeScript-проект собирается, Prisma подключена, миграции работают, PostgreSQL используется как источник данных, Docker Compose поднимает приложение, базу и pgAdmin."
