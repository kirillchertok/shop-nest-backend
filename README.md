# Shop Backend (Test Task)

REST API для управления товарами и заказами.

## Стек

- NestJS 11
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Docker / Docker Compose

## Функциональность

### Аутентификация

- Регистрация пользователя
- Логин с выдачей JWT
- Роли: USER, ADMIN

### Товары

- Получение списка товаров с пагинацией
- CRUD операций (ADMIN)
- Soft delete

### Заказы

- Создание заказа
- Просмотр своих заказов
- Проверка остатков на складе

## Переменные окружения

Создай файл `.env` в корне проекта:

NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@db:5432/shop  
JWT_SECRET=super_secret_key

## Запуск через Docker

docker-compose up --build
docker-compose exec api npx prisma migrate dev

Приложение будет доступно на http://localhost:3000

## Dev seed

POST /dev/seed

Создаёт:

- 2 пользователя (ADMIN / USER)
- 5 продуктов
- 3 заказа

## Тестовые пользователи

ADMIN  
email: admin@test.com  
password: admin123

USER  
email: user@test.com  
password: user123
