const mongoose = require('mongoose');

// Connects to MongoDB. Throws if it fails so the caller can exit cleanly.
const connectDB = async (uri) => {
  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
};

module.exports = connectDB;
