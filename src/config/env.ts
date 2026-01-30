import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const env = {
    PORT: process.env.PORT || 3000,
    JWT_SECRET: process.env.JWT_SECRET || 'super_secret_jwt_key_change_me',
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',
    MONGO_URI: process.env.MONGO_URI || '',
    NODE_ENV: process.env.NODE_ENV || 'development',
};
