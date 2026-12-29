require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(express.json({ limit: '20kb' }));
app.use('/students', studentRoutes);
app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` }));
app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'Request body contains invalid JSON.' });
  }
  if (error.status === 413) {
    return res.status(413).json({ message: 'Request body is too large.' });
  }
  console.error(error);
  return res.status(500).json({ message: 'An unexpected server error occurred.' });
});

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Student Records API running at http://localhost:${PORT}`));
  } catch (error) {
    console.error(`Unable to start Student Records API: ${error.message}`);
    process.exitCode = 1;
  }
}

if (require.main === module) start();

module.exports = { app, start };
