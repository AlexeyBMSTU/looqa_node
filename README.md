# Looqa Node — NestJS Backend

Учебный бэкенд на NestJS, повторяющий API Go-сервисов приложения Looqa.

## Стек технологий

| Технология | Роль |
|---|---|
| **NestJS** | Фреймворк (модули, DI, декораторы) |
| **PostgreSQL** | Основная БД |
| **Prisma** | ORM + миграции |
| **Redis (ioredis)** | Кэширование, сессии |
| **BullMQ** | Очереди задач (отправка email) |
| **JWT + Passport** | Аутентификация |
| **WebSockets (ws)** | Push-уведомления профиля |
| **Multer** | Загрузка файлов |
| **Nodemailer** | Отправка email |
| **Swagger** | Документация API |

## Архитектура

```
src/
├── auth/          # Регистрация, логин, JWT стратегия
├── profile/       # Профиль, email, пароль, WebSocket gateway
├── users/         # Публичные профили пользователей
├── feed/          # Лента, лайки, комментарии
├── projects/      # Проекты, заявки, отзывы
├── search/        # Поиск проектов и пользователей
├── upload/        # Загрузка файлов
├── mail/          # Отправка email через nodemailer
├── redis/         # Redis клиент и сервис
├── prisma/        # Prisma сервис
└── common/        # Декораторы, guards, хелперы
```

## Запуск

### 1. Запустить инфраструктуру
```bash
docker-compose up -d
```

### 2. Установить зависимости
```bash
npm install
```

### 3. Настроить окружение
```bash
cp .env.example .env
# Отредактируй .env при необходимости
```

### 4. Применить миграции
```bash
npm run prisma:migrate
```

### 5. Запустить dev-сервер
```bash
npm run start:dev
```

## API Endpoints

| Метод | URL | Описание | Auth |
|---|---|---|---|
| POST | /api/auth/reg | Регистрация | — |
| POST | /api/auth/login | Авторизация | — |
| POST | /api/auth/forgot-password | Сброс пароля | — |
| POST | /api/auth/reset-password | Новый пароль по токену | — |
| GET | /api/feed | Лента проектов | опц. |
| GET | /api/feed/:id/comments | Комментарии | опц. |
| POST | /api/feed/:id/like | Лайк | ✓ |
| POST | /api/feed/:id/comments | Добавить комментарий | ✓ |
| POST | /api/projects | Создать проект | owner |
| GET | /api/projects/:id | Детали проекта | опц. |
| POST | /api/projects/:id/apply | Подать заявку | qa |
| GET | /api/projects/:id/my-application | Моя заявка | ✓ |
| GET | /api/projects/:id/applications | Все заявки | owner |
| PATCH | /api/projects/:id/applications/:appId | Статус заявки | owner |
| POST | /api/projects/:id/reviews | Отзыв | accepted |
| GET | /api/search?q= | Поиск | опц. |
| GET | /api/profile | Мой профиль | ✓ |
| PATCH | /api/profile | Обновить профиль | ✓ |
| POST | /api/profile/email | Установить email | ✓ |
| POST | /api/profile/email/verify | Отправить подтверждение | ✓ |
| GET | /api/profile/email/confirm?token= | Подтвердить email | — |
| DELETE | /api/profile/email | Удалить email | ✓ |
| GET | /api/profile/email/remove-confirm?token= | Подтвердить удаление | — |
| POST | /api/profile/password | Смена пароля | ✓ |
| WS | /api/profile/ws?token= | WebSocket уведомления | JWT |
| GET | /api/users/:username | Публичный профиль | опц. |
| POST | /api/upload/attachment | Загрузить файл | ✓ |
| POST | /api/upload/avatar | Загрузить аватар | ✓ |

## Ключевые концепции Node.js/NestJS

### Event Loop
NestJS / Node.js однопоточен. Все I/O (Prisma, Redis, HTTP) — асинхронные операции, которые не блокируют Event Loop. Тяжёлые вычисления выносятся в воркеры.

### Streams
Multer использует Node.js Streams для обработки загружаемых файлов без буферизации в памяти.

### Очереди (BullMQ)
Отправка email вынесена в Bull-очередь чтобы:
- HTTP-ответ не ждал SMTP
- Автоматические ретраи при ошибках
- Масштабируемость через воркеры

### Кэширование (Redis)
- Лента (анонимная): 60 сек
- Профили: 5 мин
- Поиск: 30 сек
- Инвалидация при мутациях

### WebSocket
Нативные WS (не Socket.io) для push-уведомлений при подтверждении email.
