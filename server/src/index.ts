import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import { connectDB } from './config/db';

const start = async (): Promise<void> => {
  await connectDB();
  app.listen(SECRETS.PORT, () => {
    console.log(`Server running on port ${SECRETS.PORT}`);
  });
};

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
