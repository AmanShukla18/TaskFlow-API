"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../../.env') });
exports.env = {
    PORT: process.env.PORT || 3000,
    JWT_SECRET: process.env.JWT_SECRET || 'super_secret_jwt_key_change_me',
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',
    MONGO_URI: process.env.MONGO_URI || '',
    NODE_ENV: process.env.NODE_ENV || 'development',
};
