# FILM!

Приложение: https://film.duzu.cc

## Запуск в Docker

1. Скопируйте `.env.example` в `.env` и задайте свои пароли.
2. Запустите проект: `docker compose up -d --build`
3. Сайт доступен на http://localhost, pgAdmin — на http://localhost:8080.
4. В pgAdmin подключитесь к серверу `database` и выполните по очереди файлы из `backend/test`: `prac.init.sql`, `prac.films.sql`, `prac.shedules.sql`.

Выбор логгера — переменная `LOGGER` в `.env`: `dev`, `json` или `tskv`.

## Установка

### MongoDB

Установите MongoDB скачав дистрибутив с официального сайта или с помощью пакетного менеджера вашей ОС. Также можно воспользоваться Docker (см. ветку `feat/docker`.

Выполните скрипт `test/mongodb_initial_stub.js` в консоли `mongo`.

### Бэкенд

Перейдите в папку с исходным кодом бэкенда

`cd backend`

Установите зависимости (точно такие же, как в package-lock.json) помощью команд

`npm ci` или `yarn install --frozen-lockfile`

Создайте `.env` файл из примера `.env.example`, в нём укажите:

* `DATABASE_DRIVER` - тип драйвера СУБД - в нашем случае это `mongodb` 
* `DATABASE_URL` - адрес СУБД MongoDB, например `mongodb://127.0.0.1:27017/practicum`.  

MongoDB должна быть установлена и запущена.

Запустите бэкенд:

`npm start:debug`

Для проверки отправьте тестовый запрос с помощью Postman или `curl`.




