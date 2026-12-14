# Meow Blog

Вебзастосунок, у якому можна створювати, переглядати, редагувати й видаляти пости.

**Сайт**: https://post-blog-5ox8.onrender.com

## Автор

- **ПІБ**: Шаповалова Катерина
- **Група**: ФеІ-32
- **Дисципліна**: ДВВС «Основи веб-розробки»

## Технології

- Node.js, Express.js
- EJS (шаблонізатор)
- MongoDB, Mongoose

## Структура (патерн MVC)

| Файл / каталог | Призначення |
|---|---|
| `app.js` | Точка входу: налаштування сервера й підключення до бази |
| `models/postModel.js` | Model: схема поста (title, description, author) |
| `views/` | View: сторінки на EJS |
| `controllers/postController.js` | Controller: обробка запитів |
| `routes/postRoutes.js` | Маршрути |
| `public/` | Стилі |

## Маршрути

| Метод | Шлях | Дія |
|---|---|---|
| GET | `/` | Список постів і форма створення |
| POST | `/posts` | Створити пост |
| GET | `/posts/:id/edit` | Форма редагування |
| POST | `/posts/:id/edit` | Зберегти зміни |
| POST | `/posts/:id/delete` | Видалити пост |

## Як запустити

Потрібні Node.js 20.19 або новіший і MongoDB (локальна, у Docker або в MongoDB Atlas).

1. Встановити залежності:

   ```
   npm install
   ```

2. Запустити MongoDB. Наприклад, у Docker:

   ```
   docker run -d --name post-blog-mongo -p 127.0.0.1:27017:27017 -v post-blog-data:/data/db mongo:8
   ```

3. Якщо база не локальна або потрібен інший порт, скопіювати `.env.example` у `.env` і змінити значення:

   | Змінна | Призначення | За замовчуванням |
   |---|---|---|
   | `PORT` | Порт сервера | `3000` |
   | `MONGODB_URI` | Адреса бази даних | `mongodb://127.0.0.1:27017/post-blog` |

4. Запустити застосунок:

   ```
   npm run dev
   ```

   Або без автоматичного перезапуску: `npm start`.

5. Відкрити http://localhost:3000

## Розгортання на Render

1. Створити безкоштовну базу в MongoDB Atlas і скопіювати рядок підключення.
2. У Render створити Web Service з цього репозиторію.
3. Build Command: `npm install`, Start Command: `npm start`.
4. Додати змінну середовища `MONGODB_URI` з рядком підключення.
