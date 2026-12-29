const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is required. Copy .env.example to .env and configure your MongoDB connection.');
  }
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: Number(process.env.MONGO_TIMEOUT_MS) || 5000
  });
  console.log(`MongoDB connected to database "${mongoose.connection.name}".`);
}

module.exports = connectDB;
