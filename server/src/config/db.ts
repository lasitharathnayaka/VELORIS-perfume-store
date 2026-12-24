import mongoose from 'mongoose';

export async function connectDatabase(): Promise<void> {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  const uri =
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/veloris_perfume_store';

  try {
    await mongoose.connect(uri);
    console.log(`[VELORIS DB] Connected to MongoDB: ${mongoose.connection.name}`);
  } catch (error) {
    console.error('[VELORIS DB] MongoDB connection failed:', error);
    console.error(
      'Make sure MongoDB is running locally or update MONGO_URI in server/.env (e.g. MongoDB Atlas connection string).'
    );
    throw error;
  }
}
