# Как очень просто защитить лабораторную 8

## 1) Что сказать в начале

"Это продолжение прошлой лабораторной с REST API на Express и TypeScript.  
В этой лабораторной я добавил Docker-конфигурацию.  
Теперь приложение запускается вместе с PostgreSQL и pgAdmin через `docker compose`.  
Для контейнеров настроена отдельная сеть, автоматический перезапуск и volumes для хранения данных и логов."

## 2) Что показать в проекте за 20 секунд

Покажи и коротко прокомментируй:

- `.dockerignore` - какие файлы исключаются из Docker build context
- `Dockerfile` - образ для Express-приложения
- `Dockerfile.postgres` - образ для PostgreSQL
- `docker-compose.yml` - запуск трёх сервисов: `app`, `postgres`, `pgadmin`
- `README.md` - инструкция по запуску

## 3) Что важно проговорить по требованиям

Скажи:

- используется отдельная user-defined сеть `app-network`
- не используется default bridge
- контейнеры автоматически перезапускаются через `restart: always`
- данные PostgreSQL лежат в `postgres-data`, а не внутри контейнера
- данные pgAdmin лежат в `pgadmin-data`
- логи приложения пишутся в папку `logs`
- изменения в `src` подхватываются через bind mount и `npm run dev`

## 4) Как запускать

В терминале:

```cmd
cd C:\Users\User\Desktop\nodeJS\lab8
docker compose up --build
```

Что сказать:

"Эта команда собирает образы и запускает сразу три контейнера: приложение, PostgreSQL и pgAdmin."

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

- `lab8-app`
- `lab8-postgres`
- `lab8-pgadmin`

## 7) Как показать сеть

В терминале:

```cmd
docker network ls
docker network inspect lab8_app-network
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

- `lab8_postgres-data`
- `lab8_pgadmin-data`

Что сказать:

"Данные базы и pgAdmin сохраняются в volumes, поэтому не теряются при пересоздании контейнеров."

## 9) Как показать автоперезапуск приложения при изменении `src`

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

## 10) Как показать логи

В другом окне терминала:

```cmd
curl http://localhost:4000/posts?userId=test
```

Потом покажи файл:

- `logs/app.log`

Что сказать:

"Логи сохраняются вне контейнера, в папке проекта, поэтому они не теряются вместе с контейнером."

## 11) Как показать pgAdmin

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

## 12) Как показать restart policy

Открой `docker-compose.yml` и покажи, что у сервисов стоит:

```yml
restart: always
```

Скажи:

"Если контейнер падает, Docker автоматически пытается поднять его снова."

## 13) Если Docker Desktop не стартует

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

## 14) Финальная проверка

Покажи:

```cmd
cd C:\Users\User\Desktop\nodeJS\lab8
npm install
npm run lint
npm run build
```

И скажи в конце:

"TypeScript-проект собирается, Docker-конфигурация подготовлена, compose запускает приложение, PostgreSQL и pgAdmin, сеть и volumes настроены по требованиям."
