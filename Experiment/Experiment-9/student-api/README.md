# Student REST API

A REST API built with Node.js, Express.js, MongoDB and Mongoose.

## Features

- Add a student
- Retrieve all students
- Update a student by MongoDB ID
- Delete a student by MongoDB ID

## Requirements

- Node.js and npm
- MongoDB running locally

## Installation

```bash
npm install
npm run dev
```

The API runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a student |
| GET | `/students` | Get all students |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Sample POST Body

```json
{
  "name": "Ananya Sharma",
  "age": 21,
  "course": "B.Tech CSE",
  "email": "ananya@example.com"
}
```

The application uses `mongodb://127.0.0.1:27017/studentDB`.
