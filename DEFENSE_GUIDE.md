# Как очень просто защитить лабораторную 10

## 1) Что сказать в начале

"Это продолжение прошлой лабораторной с REST API на Express и TypeScript.  
В этой лабораторной я добавил аутентификацию через JWT.  
Появилась сущность `Admin`, метод `/login`, Bearer-аутентификация и middleware для защиты всех роутов, кроме `/` и `/login`.  
Пароль пользователя перед сохранением хешируется через `bcrypt`.  
Приложение по-прежнему работает с PostgreSQL через Prisma и запускается в Docker."

## 2) Что показать в проекте за 20 секунд

Покажи и коротко прокомментируй:

- `prisma/schema.prisma` - схема Prisma, включая `Admin`
- `src/common/auth.ts` - bcrypt и JWT
- `src/common/auth.middleware.ts` - проверка токена и авторизация
- `src/resources/auth/auth.router.ts` - маршрут `/login`
- `src/resources/admins` - работа с администратором
- `README.md` - инструкция по запуску

## 3) Что важно проговорить по требованиям

Скажи:

- используется PostgreSQL через Prisma ORM
- в базе есть отдельная сущность `Admin`
- для входа используется `POST /login`
- JWT подписывается через `JWT_SECRET_KEY` из `.env`
- все маршруты, кроме `/` и `/login`, требуют Bearer JWT
- при отсутствии или невалидном токене возвращается `401`
- если админ из токена не найден в БД, возвращается `403`
- пароль пользователя хешируется через `bcrypt`

## 4) Как запускать

В терминале:

```cmd
cd C:\Users\User\Desktop\nodeJS\lab10
docker compose up --build
```

Что сказать:

"Эта команда собирает образы и запускает три контейнера: приложение, PostgreSQL и pgAdmin.  
При старте приложения автоматически выполняются миграции, а затем создаётся администратор `admin/admin`, если его ещё нет в базе."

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

- `lab10-app`
- `lab10-postgres`
- `lab10-pgadmin`

## 7) Как показать сеть

В терминале:

```cmd
docker network ls
docker network inspect lab10_app-network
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

- `lab10_postgres-data`
- `lab10_pgadmin-data`

Что сказать:

"Данные базы и pgAdmin сохраняются в volumes, поэтому не теряются при пересоздании контейнеров."

## 9) Как показать, что `/login` работает

В другом окне терминала:

```cmd
curl -s -X POST http://localhost:4000/login -H "Content-Type: application/json" -d "{\"login\":\"admin\",\"password\":\"admin\"}"
```

Что сказать:

"Я отправляю логин и пароль администратора.  
В ответе сервис возвращает JWT token."

Покажи, что в ответе есть:

- `token`

## 10) Как показать, что без токена доступ запрещён

```cmd
curl -i http://localhost:4000/users
```

Ожидаемо:

- `401 Unauthorized`

Что сказать:

"Все маршруты кроме `/` и `/login` защищены, поэтому без Bearer JWT доступ запрещён."

## 11) Как показать доступ с валидным JWT

Сначала получи токен через `/login`, потом выполни:

```cmd
curl -s http://localhost:4000/users -H "Authorization: Bearer JWT_TOKEN"
```

Ожидаемо:

- успешный ответ `200`

## 12) Как показать `403 Forbidden`

Скажи:

"Если JWT формально валиден, но пользователь из payload отсутствует в БД, сервис вернёт `403 Forbidden`."

Если захотят увидеть руками, можно показать заранее подготовленный фейковый токен или объяснить это по middleware.

## 13) Как показать, что пароль пользователя хешируется

Создай пользователя через защищённый запрос:

```cmd
curl -s -X POST http://localhost:4000/users -H "Authorization: Bearer JWT_TOKEN" -H "Content-Type: application/json" -d "{\"email\":\"user1@example.com\",\"name\":\"User One\",\"password\":\"plain-pass\",\"salt\":\"ignored\"}"
```

Потом через pgAdmin или `psql` покажи, что в таблице `users`:

- `password` начинается примерно с `$2b$`
- это не исходная строка `plain-pass`

Что сказать:

"Пароль не хранится в открытом виде.  
Перед записью в БД он хешируется через `bcrypt`."

## 14) Как показать, что данные реально идут в PostgreSQL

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

## 15) Как показать миграции

Покажи файлы:

- `prisma/schema.prisma`
- `prisma/migrations/.../migration.sql`

Что сказать:

"Схема описана в Prisma, а таблицы создаются миграциями.  
При старте контейнера приложения выполняется `prisma migrate deploy`."

## 16) Как показать автоперезапуск приложения при изменении `src`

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

## 17) Как показать логи

В другом окне терминала:

```cmd
curl http://localhost:4000/posts?userId=test
```

Потом покажи файл:

- `logs/app.log`

Что сказать:

"Логи сохраняются вне контейнера, в папке проекта, но чувствительные поля вроде `password` в логах маскируются."

## 18) Как показать pgAdmin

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

## 19) Как показать restart policy

Открой `docker-compose.yml` и покажи, что у сервисов стоит:

```yml
restart: always
```

Скажи:

"Если контейнер падает, Docker автоматически пытается поднять его снова."

## 20) Если Docker Desktop не стартует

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

## 21) Финальная проверка

Покажи:

```cmd
cd C:\Users\User\Desktop\nodeJS\lab10
npm install
npx eslint --ext .ts src/
npx tsc -p tsconfig.json
```

И скажи в конце:

"TypeScript-проект собирается, Prisma подключена, JWT-аутентификация работает, `/login` выдает токен, защищённые роуты требуют Bearer JWT, пароли хешируются через `bcrypt`, а Docker Compose поднимает приложение, базу и pgAdmin."
