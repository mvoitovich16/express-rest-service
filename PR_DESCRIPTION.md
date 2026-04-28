## Summary

- Продолжена предыдущая лабораторная в новой папке `lab8` на основе TypeScript-версии REST API.
- Добавлены `.dockerignore`, `Dockerfile` для Express-приложения и `Dockerfile.postgres` для PostgreSQL.
- Добавлен `docker-compose.yml` для запуска приложения, PostgreSQL и pgAdmin в отдельной user-defined сети.
- Настроены `restart: always`, bind mount для `src`, хранение логов в `logs` и named volumes для PostgreSQL и pgAdmin.
- Обновлены `README.md` и `DEFENSE_GUIDE.md` с инструкциями по запуску и защите лабораторной.

## Test plan

- [x] `npm install`
- [x] `npx eslint --ext .ts src/`
- [x] `npx tsc -p tsconfig.json`
- [x] `docker compose up --build`
- [x] Проверить доступность `http://localhost:4000`
- [x] Проверить доступность `http://localhost:5050`
- [x] Проверить наличие сети `lab8_app-network`
- [x] Проверить наличие volume для PostgreSQL и pgAdmin
