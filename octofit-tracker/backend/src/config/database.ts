import mongoose from 'mongoose';

const connectionString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';
const db = mongoose.connection;

async function connectToDatabase() {
  try {
    await mongoose.connect(connectionString, {
      dbName: 'octofit_db',
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`Connected to MongoDB database: ${db.name}`);
  } catch (error) {
    console.warn('MongoDB connection unavailable, continuing with fallback data:', error);
  }
}

void connectToDatabase();

db.on('error', (error) => {
  console.warn('MongoDB connection error:', error);
});

export default db;
