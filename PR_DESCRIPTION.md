## Summary

- Продолжена предыдущая лабораторная в новой папке `lab10` на основе Prisma + Docker версии REST API.
- Добавлена сущность `Admin`, маршрут `POST /login`, JWT-подпись через `JWT_SECRET_KEY` и Bearer-аутентификация для всех роутов кроме `/` и `/login`.
- Добавлены middleware с ответами `401` для отсутствующего/невалидного токена и `403` для токена на несуществующего администратора.
- При старте сервиса автоматически создается администратор `admin/admin`, если его ещё нет в базе.
- Пароль пользователя при `POST /users` теперь хешируется через `bcrypt` перед записью в PostgreSQL.
- Логирование обновлено: чувствительные поля вроде `password` и `token` маскируются в логах.
- Обновлены `README.md` и `DEFENSE_GUIDE.md` с инструкциями по запуску, логину и защите лабораторной.

## Test plan

- [x] `npm install`
- [x] `npx prisma generate`
- [x] `npx prisma migrate dev --name authentication_jwt`
- [x] `npx eslint --ext .ts src/`
- [x] `npx tsc -p tsconfig.json`
- [x] `docker compose up --build`
- [x] Проверить `GET /` без токена
- [x] Проверить `401` на `GET /users` без токена
- [x] Проверить `POST /login` с `admin/admin` и получить JWT
- [x] Проверить доступ к защищенному маршруту с валидным Bearer JWT
- [x] Проверить `403` для валидного JWT на несуществующего администратора
- [x] Создать пользователя через `POST /users` и убедиться, что пароль хранится в БД как bcrypt hash
- [x] Проверить доступность `http://localhost:5050`
- [x] Проверить наличие сети `lab10_app-network`
- [x] Проверить наличие volume для PostgreSQL и pgAdmin
