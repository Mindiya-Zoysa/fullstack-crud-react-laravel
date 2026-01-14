# Product Management System (React + Laravel CRUD)

This is a full-stack CRUD application built to demonstrate a **Separated Architecture**, where **Laravel 11** serves as a stateless REST API and **React.js** handles the dynamic frontend user interface.

## 🚀 Key Features

- **Complete CRUD:** Create, Read, Update, and Delete products.
- **RESTful API:** Developed with Laravel Resource Controllers.
- **Single Page Application (SPA):** Managed with React Router.
- **Modern UI:** Built with Bootstrap 5 and FontAwesome icons.
- **Validation:** Server-side validation with Laravel and client-side feedback.

---

## 🛠️ Architecture Overview

The application is split into two independent services:

### Backend (Laravel API)

- Handles database migrations and schema.
- Provides JSON endpoints for the frontend.
- CORS configured for secure cross-origin requests.

### Frontend (React UI)

- Uses **Axios** for HTTP requests.
- State management with React Hooks (`useState`, `useEffect`).
- Routing via `react-router-dom`.

---

## ⚙️ Installation & Setup

### 1. Backend Setup (Laravel)

```bash
# Navigate to the backend folder
cd backend-api

# Install dependencies
composer install

# Create environment file and generate key
cp .env.example .env
php artisan key:generate

# Note: Ensure you configure your database in .env
# (DB_DATABASE=demo_g1)

# Run migrations
php artisan migrate:refresh

# Start the API server
php artisan serve
```

### 2. Frontend Setup (React)

```bash
# Navigate to the frontend folder
cd frontend-ui

# Install dependencies
npm install

# Start the development server
npm start
```

---

## 📡 API Endpoints

The backend follows RESTful principles. All endpoints are prefixed with `/api`.

| Method   | Endpoint             | Description                                                |
| :------- | :------------------- | :--------------------------------------------------------- |
| `GET`    | `/api/products`      | Retrieves a list of all products from the database.        |
| `POST`   | `/api/products`      | Creates a new product record. Requires `name` and `price`. |
| `GET`    | `/api/products/{id}` | Fetches details of a specific product for the Edit view.   |
| `PUT`    | `/api/products/{id}` | Updates an existing product's information.                 |
| `DELETE` | `/api/products/{id}` | Permanently removes a product from the database.           |

---

## 💻 Tech Stack

- **Frontend:** React.js, Bootstrap 5, Axios, FontAwesome
- **Backend:** Laravel 11 (PHP 8.2+), MySQL

---

## 👨‍💻 Author

**Mindiya De Zoysa**

- **GitHub:** **[Mindiya-Zoysa](https://github.com/Mindiya-Zoysa)**
- **LinkedIn:** **[Mindiya De Zoysa](https://www.linkedin.com/in/mindiya-de-zoysa)**

---
