# Assignment 5: Student Records REST API

Persistent CRUD API using Node.js, Express, and MongoDB/Mongoose. Student records include a required name, unique email, age of at least 18, required course, and an enrollment date defaulting to the current date.

## Setup and run

1. Install MongoDB locally, or create a MongoDB Atlas database.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` to your connection string.
3. Run:

   ```powershell
   npm install
   npm start
   ```

The server starts at `http://localhost:5000` after the database connection succeeds. `PORT` and `MONGO_TIMEOUT_MS` can be set in `.env`. Never commit `.env` or a database credential.

## Routes

| Method | Route | Result |
| --- | --- | --- |
| POST | `/students` | Create a student (`name`, `email`, `age`, `course`; optional `enrollmentDate`); returns `201` |
| GET | `/students` | List students; optionally filter with `?minAge=20` |
| GET | `/students/:id` | Fetch a student by MongoDB ObjectId |
| PUT | `/students/:id` | Update one or more supplied student fields |
| DELETE | `/students/:id` | Delete a student |

Malformed IDs, validation errors, and duplicate emails return `400`; a well-formed ID with no matching record returns `404`.
