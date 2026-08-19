# Courses App

A full-stack online course store built with **Node.js, Express and MongoDB**. Users can browse courses, add them to a cart, place orders and manage a profile — with registration, login and an admin area for adding and editing courses.

## Features

- 🔐 User authentication (register / login) with bcrypt-hashed passwords
- 🛒 Shopping cart with quantity controls and order placement
- 📚 Course management: add, edit and delete courses (with image upload)
- 👤 User profile with avatar upload
- 🗂️ Orders stored per user
- 🌍 Multilingual UI: German, English, Russian, Ukrainian
- 🛡️ Security: helmet, CSRF protection, express-validator, secure sessions
- 📱 Responsive design with Bulma CSS
- 🐳 Docker support

## Tech Stack

| Layer      | Technology                              |
|------------|------------------------------------------|
| Backend    | Node.js, Express 4                       |
| Database   | MongoDB (Mongoose, connect-mongodb-session) |
| Templating | Express Handlebars (`.hbs`)              |
| Frontend   | Bulma CSS, vanilla JS                    |
| Auth       | bcryptjs, express-session                |
| Uploads    | Multer                                   |

## Getting Started

### Requirements

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

```bash
git clone https://github.com/Mykola-Zhmurko/courses_app.git
cd courses_app
npm install
```

### Run

```bash
npm start          # production
npm run dev        # development (nodemon auto-reload)
```

Then open http://localhost:3000

### Docker

```bash
docker build -t courses-app .
docker run -p 3000:3000 --env-file .env courses-app
```

## Project Structure

```
├── index.js           # App entry point
├── routes/            # Express routers (auth, courses, cart, orders, ...)
├── models/            # Mongoose models
├── middleware/        # Auth, language, file upload, error handling
├── views/             # Handlebars templates (layouts, partials)
├── public/            # Static assets (JS, CSS)
├── locales/           # i18n translations (de, en, ru, ua)
└── utils/             # Helpers and validators
```
