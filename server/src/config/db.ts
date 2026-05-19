import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  const uri = SECRETS.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }
  await mongoose.connect(uri);
  console.log('MongoDB connected');
};
