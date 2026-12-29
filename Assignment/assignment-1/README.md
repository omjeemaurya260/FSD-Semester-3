# Assignment 1: Product Management REST API

An Express REST API for creating, viewing, updating, deleting, and filtering products. Data is stored in memory and resets when the server restarts.

## Run

```powershell
npm install
npm start
```

The server listens on `http://localhost:2000` by default. Set `PORT` to change it.

## Routes

| Method | Route | Result |
| --- | --- | --- |
| GET | `/products` | List all products |
| GET | `/products/:id` | Get one product |
| GET | `/products/category/:category` | Filter by category (case-insensitive) |
| POST | `/products` | Create a product; expects `name`, `category`, `price`, and `quantity` |
| PUT | `/products/:id` | Update one or more product fields |
| DELETE | `/products/:id` | Delete a product |

Example create body:

```json
{ "name": "Keyboard", "category": "Electronics", "price": 49.99, "quantity": 12 }
```

Invalid fields and IDs return a descriptive `400` response; unknown product IDs and categories return `404`.
