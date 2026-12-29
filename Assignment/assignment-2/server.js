const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const books = [
  { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
  { id: 2, title: '1984', author: 'George Orwell', year: 1949 }
];
let nextId = 3;

function readBookFields(body, res, { partial = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.status(400).json({ message: 'Request body must be a JSON object.' });
    return null;
  }

  const fields = {};
  for (const key of ['title', 'author']) {
    if (body[key] !== undefined) {
      if (typeof body[key] !== 'string' || !body[key].trim()) {
        res.status(400).json({ message: `${key} must be a non-empty string.` });
        return null;
      }
      fields[key] = body[key].trim();
    }
  }
  if (body.year !== undefined) {
    const year = Number(body.year);
    if ((typeof body.year !== 'number' && typeof body.year !== 'string') ||
        String(body.year).trim() === '' ||
        !Number.isInteger(year) || year < 0 || year > 9999) {
      res.status(400).json({ message: 'year must be a whole number from 0 to 9999.' });
      return null;
    }
    fields.year = year;
  }

  if (!partial && ['title', 'author', 'year'].some((key) => fields[key] === undefined)) {
    res.status(400).json({ message: 'title, author, and year are required.' });
    return null;
  }
  if (partial && Object.keys(fields).length === 0) {
    res.status(400).json({ message: 'Provide at least one book field to update.' });
    return null;
  }
  return fields;
}

function getBookId(value, res) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ message: 'Book ID must be a positive integer.' });
    return null;
  }
  return id;
}

app.get('/api/books', (_req, res) => res.json(books));

app.get('/api/books/:id', (req, res) => {
  const id = getBookId(req.params.id, res);
  if (id === null) return;
  const book = books.find((item) => item.id === id);
  if (!book) return res.status(404).json({ message: 'Book not found.' });
  return res.json(book);
});

app.post('/api/books', (req, res) => {
  const fields = readBookFields(req.body, res);
  if (!fields) return;
  const book = { id: nextId++, ...fields };
  books.push(book);
  return res.status(201).json(book);
});

app.put('/api/books/:id', (req, res) => {
  const id = getBookId(req.params.id, res);
  if (id === null) return;
  const book = books.find((item) => item.id === id);
  if (!book) return res.status(404).json({ message: 'Book not found.' });
  const fields = readBookFields(req.body, res, { partial: true });
  if (!fields) return;
  Object.assign(book, fields);
  return res.json(book);
});

app.delete('/api/books/:id', (req, res) => {
  const id = getBookId(req.params.id, res);
  if (id === null) return;
  const index = books.findIndex((item) => item.id === id);
  if (index === -1) return res.status(404).json({ message: 'Book not found.' });
  const [book] = books.splice(index, 1);
  return res.json({ message: 'Book deleted successfully.', book });
});

app.use('/api', (_req, res) => res.status(404).json({ message: 'API route not found.' }));
app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'Request body contains invalid JSON.' });
  }
  console.error(error);
  return res.status(500).json({ message: 'An unexpected server error occurred.' });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Library app running at http://localhost:${PORT}`));
}

module.exports = app;