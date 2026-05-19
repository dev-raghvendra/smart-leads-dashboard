import dotenv from 'dotenv';
dotenv.config();

export const SECRETS = {
    JWT_SECRET: String(process.env.JWT_SECRET) ?? 'default_secret_key',
    JWT_EXPIRES_IN: String((process.env.JWT_EXPIRES_IN)) ?? '7d',
    NODE_ENV: String((process.env.NODE_ENV)) ?? 'development',
    MONGODB_URI: String((process.env.MONGODB_URI)) ?? 'mongodb://localhost:27017/smart-leads',
    CLIENT_URL: String((process.env.CLIENT_URL)) ?? 'http://localhost:5173',
    PORT: Number((process.env.PORT)) ?? 5000,
} as const;    