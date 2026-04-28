## Summary

- Продолжена предыдущая лабораторная в новой папке `lab7` на основе TypeScript-версии REST API.
- Добавлен единый модуль логирования на `winston` и `morgan`.
- Запросы логируются с `url`, query-параметрами, `body` и кодом ответа.
- Добавлен Express middleware для логирования необработанных ошибок и возврата стандартного ответа `500 Internal Server Error`.
- Добавлены обработчики и логирование ошибок для `uncaughtException` и `unhandledRejection`.
- Логи разделены по файлам: `logs/app.log` и `logs/error.log`.

## Test plan

- [ ] `npm install`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `npm start`
- [ ] Выполнить любой GET/POST-запрос и проверить появление записи в `logs/app.log`
- [ ] Временно проверить `throw new Error('Oops!')` после `registerProcessErrorHandlers();`
- [ ] Временно проверить `Promise.reject(new Error('Oops!'))` после `registerProcessErrorHandlers();`
- [ ] Убедиться, что ошибки попадают в `logs/error.log`
