# Express REST service (MITSO, Lab 6)

Лабораторная работа по теме Express REST API, вариант 5 (предметная область "Блог").

## Стек

- Node.js + Express
- ES Modules
- In-memory хранилище (обычные массивы в памяти)

## Запуск

```bash
npm install
npm start
```

Сервис запускается на:

`http://localhost:4000`

## Быстрая проверка

```bash
npm run lint
```

## Реализованные ресурсы

- `users`
- `posts`
- `comments`

## Endpoint'ы

### Users

- `GET /users` - получить всех пользователей
- `GET /users/:id` - получить пользователя по id
- `GET /users/:id/posts` - получить все посты пользователя
- `GET /users/:id/comments` - получить все комментарии пользователя
- `POST /users` - создать пользователя
- `PUT /users/:id` - обновить пользователя
- `DELETE /users/:id` - удалить пользователя (каскадно удаляются его post/comment)

### Posts

- `GET /posts` - получить все посты
- `GET /posts/:id` - получить пост по id
- `GET /posts/:id/user` - получить автора поста
- `GET /posts/:id/comments` - получить комментарии к посту
- `POST /posts` - создать пост (`userId` в body или query)
- `PUT /posts/:id` - обновить пост
- `DELETE /posts/:id` - удалить пост (каскадно удаляются комментарии к посту)

### Comments

- `GET /comments` - получить все комментарии
- `GET /comments/:id` - получить комментарий по id
- `GET /comments/:id/user` - получить автора комментария
- `GET /comments/:id/post` - получить пост комментария
- `POST /comments` - создать комментарий (`userId` и `postId` в body или query)
- `PUT /comments/:id` - обновить комментарий
- `DELETE /comments/:id` - удалить комментарий

## Примеры тела запроса

### Создать пользователя

```json
{
  "email": "user1@example.com",
  "name": "User One",
  "password": "pass123",
  "salt": "salt123"
}
```

### Создать пост

```json
{
  "title": "My first post",
  "text": "Post text",
  "userId": "USER_ID"
}
```

### Создать комментарий

```json
{
  "text": "Nice post!",
  "userId": "USER_ID",
  "postId": "POST_ID"
}
```

## Для защиты

- Пошаговый сценарий: `DEFENSE_GUIDE.md`
- Автодемо для PowerShell: `demo.ps1`
