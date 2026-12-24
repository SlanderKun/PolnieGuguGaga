# Gugu Gaga — алгоритмы дискретной математики

Веб-приложение на Next.js, React и TypeScript. Для первой работы достаточно браузера и запущенного приложения. Во второй работе Prisma читает битовые маски из PostgreSQL 18.

- [Лабораторная № 1](http://localhost:4000/lab1) — таблица истинности, СДНФ и СКНФ.
- [Лабораторная № 2](http://localhost:4000/lab2) — шесть битовых операций над масками длиной от 1 до 4 байт.

## Первый запуск

Установите Git, Node.js 24.11 или новее в ветке 24.x с npm и Docker с Compose v2. На Windows запустите Docker Desktop. Приложение работает на компьютере, в контейнере запускается только база данных.

1. Склонируйте проект и установите зависимости.

   ```sh
   git clone https://github.com/SlanderKun/PolnieGuguGaga.git
   cd PolnieGuguGaga
   npm ci
   ```

2. Создайте рядом с `package.json` файл `.env`. Для локальной базы из [docker-compose.yml](docker-compose.yml) добавьте строку

   ```dotenv
   DATABASE_URL="postgresql://postgres:mysecretpassword@localhost:5432/gugu_gaga"
   ```

3. Запустите PostgreSQL, примените миграцию и добавьте четыре тестовые маски.

   ```sh
   docker compose up -d --wait database
   npx prisma db migrate
   npm run db:seed
   ```

4. Запустите приложение и откройте [первую](http://localhost:4000/lab1) или [вторую](http://localhost:4000/lab2) работу.

   ```sh
   npm run dev
   ```

Для запуска только первой работы пропустите шаги 2 и 3. Docker в этом случае не нужен.

## Повторный запуск и остановка

Из корня проекта выполните

```sh
docker compose up -d --wait database
npm run dev
```

Чтобы остановить приложение, нажмите **Ctrl+C**. Затем выполните `docker compose stop database`. Маски сохранятся в томе `postgres_data`.

## Запуск собранной версии

После настройки базы остановите сервер разработки и выполните

```sh
npm run build
npm start -- -p 4000
```

Для публичного развёртывания задайте собственный `DATABASE_URL` и используйте отдельные учётные данные. Пример выше предназначен для локальной разработки.
