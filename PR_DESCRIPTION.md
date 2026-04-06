## Summary

- Реализован REST сервис по варианту 5 (предметная область "Блог") на Express.
- Добавлены ресурсы `users`, `posts`, `comments` с модульной архитектурой (`model/repository/service/controller/router`).
- Реализованы все endpoint'ы по заданию, связи между сущностями и каскадное удаление:
  - при удалении `User` удаляются связанные `Post` и `Comment`
  - при удалении `Post` удаляются связанные `Comment`
- Данные хранятся в памяти (JS-массивы), формат запросов/ответов — `application/json`, порт — `4000`.
- Обновлен `README.md`, добавлены `DEFENSE_GUIDE.md` и `demo.ps1` для удобной защиты.

## Test plan

- [ ] `npm install`
- [ ] `npm run lint`
- [ ] `npm start`
- [ ] Запустить `.\demo.ps1` и проверить:
  - [ ] создание user/post/comment
  - [ ] получение связанных данных
  - [ ] каскадное удаление post/comment после удаления user
