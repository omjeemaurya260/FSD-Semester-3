# Assignment 2: Library Management System

A browser-based library catalog built with HTML, CSS, JavaScript, and Express. Add, list, edit, and delete books from the page; the API stores books in memory and resets when the server restarts.

## Run

```powershell
npm install
npm start
```

Open `http://localhost:3000`. The browser interface uses the API, so no Postman steps are required. Set `PORT` to choose another port.

## API

| Method | Route | Result |
| --- | --- | --- |
| GET | `/api/books` | List books |
| GET | `/api/books/:id` | Fetch a book for editing |
| POST | `/api/books` | Add `title`, `author`, `year` |
| PUT | `/api/books/:id` | Update one or more fields |
| DELETE | `/api/books/:id` | Delete a book |
