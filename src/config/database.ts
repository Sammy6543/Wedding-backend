import mongoose from 'mongoose';
import { env } from './env';

export async function connectDatabase() {
  if (!env.mongoUri) {
    throw new Error('MONGO_URI is not defined');
  }

  await mongoose.connect(env.mongoUri);

  mongoose.connection.on('connected', () => {
    console.log('[db] MongoDB connected');
  });

  mongoose.connection.on('error', (err) => {
    console.error('[db] MongoDB connection error', err);
  });
}

