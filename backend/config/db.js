const mongoose = require('mongoose');

/**
 * MongoDB connection is intentionally optional. If MONGO_URI is not set,
 * or the connection fails, the API keeps running using the in-memory
 * fallback store in controllers/enquiryController.js. This keeps the
 * assignment runnable out of the box without forcing a database setup.
 */
async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.log('[db] MONGO_URI not set — running with in-memory storage.');
    return false;
  }

  try {
    await mongoose.connect(uri);
    console.log('[db] Connected to MongoDB.');
    return true;
  } catch (error) {
    console.error('[db] MongoDB connection failed, falling back to in-memory storage:', error.message);
    return false;
  }
}

module.exports = connectDB;
