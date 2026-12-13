# BookStore (MERN)

A full-stack bookstore app on the MERN stack: add, browse, edit and delete books.

**Live demo:** https://book-store-mern-coral.vercel.app

## Stack

- **Frontend:** React 18, Vite, React Router, Tailwind CSS, Axios, notistack (toast messages)
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas
- **Hosting:** Vercel

## Features

- Full CRUD for books (title, author, publish year)
- Switch between a table view and a card view
- Book details shown in a modal from the card view
- Loading spinners and success/error toasts

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/books` | List all books |
| GET | `/books/:id` | Get one book |
| POST | `/books` | Add a book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

## Run locally

```bash
# backend (http://localhost:5555)
cd backend
npm install
npm run dev

# frontend
cd frontend
npm install
npm run dev
```

Before starting the backend, copy `backend/.env.example` to `backend/.env` and set `MONGODB_URL` to your MongoDB connection string. When deploying, set `MONGODB_URL` as an environment variable in Vercel.

## Project layout

```
backend/
  index.js          Express server
  routes/           Book routes
  models/           Book schema
frontend/src/
  pages/            Home, CreateBooks, EditBooks, ShowBook, DeleteBooks
  components/       Table/card views, modal, spinner, back button
```
