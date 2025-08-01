const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error('Database connection failed. Please check:');
    console.error('1. Your .env MONGO_URI is correct');
    console.error('2. MongoDB service is running (if local)');
    console.error('3. Network connection (if remote)');
    console.error('Full error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
