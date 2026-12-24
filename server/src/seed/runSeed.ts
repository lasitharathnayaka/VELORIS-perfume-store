import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import { seedDatabase } from './seedData.js';

async function run() {
  await connectDatabase();
  await seedDatabase(true);
  console.log('[VELORIS SEED] Database seeded successfully.');
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
