
# 🛍️ ShopZone – Mini Shop

A modern and responsive mini e-commerce application built with React, Vite, Tailwind CSS, Axios, and the DummyJSON API.

This project was developed as part of **Week 9 – Day 1: Data Fetching in React**.

## 🚀 Project Overview

ShopZone is a mini online shop that demonstrates how to organize data fetching in React applications using a clean service-layer architecture and custom hooks.

The application allows users to browse products, search for items, filter by category, view product details, add new products, and delete products.

## ✨ Features

- Display products from DummyJSON API.
- Fetch product categories.
- Search products by name.
- Filter products by category.
- Server-side pagination.
- View individual product details.
- Add new products using POST requests.
- Delete products using DELETE requests.
- Optimistic UI updates with rollback on errors.
- Parallel API requests using Promise.all.
- Loading, error, and empty states.
- Synchronize category and page with URL parameters.
- Responsive design for desktop, tablet, and mobile.

## 🛠️ Technologies Used

- React
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- Axios
- DummyJSON API
- React Hooks
- CSS

## 📁 Project Structure

```text
week9-shop/
├── public/
├── src/
│   ├── api/
│   │   ├── client.js
│   │   └── products.js
│   ├── hooks/
│   │   ├── useProducts.js
│   │   └── useProduct.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate into the project

```bash
cd week9-shop
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

```text
http://localhost:5173
```

## 🌐 API Integration

This project uses the DummyJSON API.

Base URL:

```text
https://dummyjson.com
```

Endpoints used:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Fetch products |
| GET | `/products/:id` | Fetch one product |
| GET | `/products/category-list` | Fetch categories |
| GET | `/products/category/:category` | Filter products |
| GET | `/products/search?q=` | Search products |
| POST | `/products/add` | Add a product |
| DELETE | `/products/:id` | Delete a product |

## 🧠 Week 9 Learning Objectives

This project demonstrates:

1. Separating API logic from React components.
2. Creating reusable service functions.
3. Using custom hooks for data fetching.
4. Fetching data on component mount and when inputs change.
5. Using AbortController to cancel requests.
6. Running independent API requests in parallel with Promise.all.
7. Managing URL search parameters.
8. Sending POST and DELETE requests from event handlers.
9. Implementing optimistic updates and rollback.
10. Understanding the limitations of useEffect for data fetching.

## ⚠️ Important Note

DummyJSON simulates product creation and deletion. Changes are not permanently saved to its server.

## 👩‍💻 Author

**Belise Uwase**

Advanced Frontend Web Development

**Week 9 – Day 1: Data Fetching in React**
