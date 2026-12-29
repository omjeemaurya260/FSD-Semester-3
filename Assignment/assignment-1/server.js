const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 2000;
app.use(express.json());

let nextId = 4;
const products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 999.99, quantity: 10 },
  { id: 2, name: 'Headphones', category: 'Electronics', price: 149.99, quantity: 25 },
  { id: 3, name: 'Running Shoes', category: 'Footwear', price: 89.99, quantity: 15 }
];

function parseId(value, res) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ message: 'Product ID must be a positive integer.' });
    return null;
  }
  return id;
}

function isNumericValue(value) {
  return (typeof value === 'number' || typeof value === 'string') &&
    String(value).trim() !== '' &&
    Number.isFinite(Number(value));
}

function validateProduct(input, res, { partial = false } = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    res.status(400).json({ message: 'Request body must be a JSON object.' });
    return null;
  }

  const fields = ['name', 'category', 'price', 'quantity'];
  if (!partial && fields.some((field) => input[field] === undefined)) {
    res.status(400).json({ message: 'name, category, price, and quantity are required.' });
    return null;
  }

  const product = {};
  if (input.name !== undefined) {
    if (typeof input.name !== 'string' || !input.name.trim()) {
      res.status(400).json({ message: 'name must be a non-empty string.' });
      return null;
    }
    product.name = input.name.trim();
  }
  if (input.category !== undefined) {
    if (typeof input.category !== 'string' || !input.category.trim()) {
      res.status(400).json({ message: 'category must be a non-empty string.' });
      return null;
    }
    product.category = input.category.trim();
  }
  if (input.price !== undefined) {
    const price = Number(input.price);
    if (!isNumericValue(input.price) || price < 0) {
      res.status(400).json({ message: 'price must be a non-negative number.' });
      return null;
    }
    product.price = price;
  }
  if (input.quantity !== undefined) {
    const quantity = Number(input.quantity);
    if (!isNumericValue(input.quantity) || !Number.isInteger(quantity) || quantity < 0) {
      res.status(400).json({ message: 'quantity must be a non-negative integer.' });
      return null;
    }
    product.quantity = quantity;
  }
  if (partial && Object.keys(product).length === 0) {
    res.status(400).json({ message: 'Provide at least one product field to update.' });
    return null;
  }
  return product;
}

app.get('/products', (_req, res) => res.json(products));

app.get('/products/category/:category', (req, res) => {
  const matches = products.filter(
    (product) => product.category.toLowerCase() === req.params.category.toLowerCase()
  );
  if (matches.length === 0) {
    return res.status(404).json({ message: `No products found in category '${req.params.category}'.` });
  }
  return res.json(matches);
});

app.get('/products/:id', (req, res) => {
  const id = parseId(req.params.id, res);
  if (id === null) return;
  const product = products.find((item) => item.id === id);
  if (!product) return res.status(404).json({ message: `Product with ID ${id} not found.` });
  return res.json(product);
});

app.post('/products', (req, res) => {
  const fields = validateProduct(req.body, res);
  if (!fields) return;
  const product = { id: nextId++, ...fields };
  products.push(product);
  return res.status(201).json({ message: 'Product added successfully.', product });
});

app.put('/products/:id', (req, res) => {
  const id = parseId(req.params.id, res);
  if (id === null) return;
  const product = products.find((item) => item.id === id);
  if (!product) return res.status(404).json({ message: `Product with ID ${id} not found.` });
  const fields = validateProduct(req.body, res, { partial: true });
  if (!fields) return;
  Object.assign(product, fields);
  return res.json({ message: 'Product updated successfully.', product });
});

app.delete('/products/:id', (req, res) => {
  const id = parseId(req.params.id, res);
  if (id === null) return;
  const index = products.findIndex((item) => item.id === id);
  if (index === -1) return res.status(404).json({ message: `Product with ID ${id} not found.` });
  const [product] = products.splice(index, 1);
  return res.json({ message: 'Product deleted successfully.', product });
});

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'Request body contains invalid JSON.' });
  }
  console.error(error);
  return res.status(500).json({ message: 'An unexpected server error occurred.' });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Product API running at http://localhost:${PORT}`));
}

module.exports = app;