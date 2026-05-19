import mongoose from 'mongoose';
import { SECRETS } from './secrets';
console.log('Connecting to MongoDB with URI:', SECRETS);

export const connectDB = async (): Promise<void> => {
  const uri = SECRETS.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }
  await mongoose.connect(uri);
  console.log('MongoDB connected');
};
