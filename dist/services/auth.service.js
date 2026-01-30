"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const user_model_1 = __importDefault(require("../models/user.model"));
const AppError_1 = require("../errors/AppError");
const jwt_util_1 = require("../utils/jwt.util");
class AuthService {
    async register(userData) {
        const existingUser = await user_model_1.default.findOne({ email: userData.email });
        if (existingUser) {
            throw new AppError_1.AppError('User already exists', 400);
        }
        const hashedPassword = await bcrypt_1.default.hash(userData.password, 12);
        const newUser = await user_model_1.default.create({
            email: userData.email,
            password: hashedPassword,
            role: userData.role || 'user',
        });
        const token = (0, jwt_util_1.signToken)({ id: newUser.id, role: newUser.role });
        // Remove password from response
        const userWithoutPassword = newUser.toObject();
        delete userWithoutPassword.password;
        return { user: userWithoutPassword, token };
    }
    async login(userData) {
        const user = await user_model_1.default.findOne({ email: userData.email }).select('+password');
        if (!user || user.password === undefined) {
            throw new AppError_1.AppError('Invalid email or password', 401);
        }
        const isPasswordValid = await bcrypt_1.default.compare(userData.password, user.password);
        if (!isPasswordValid) {
            throw new AppError_1.AppError('Invalid email or password', 401);
        }
        const token = (0, jwt_util_1.signToken)({ id: user.id, role: user.role });
        const userWithoutPassword = user.toObject();
        delete userWithoutPassword.password;
        return { user: userWithoutPassword, token };
    }
    // Helper for other services to find user
    async findUserById(id) {
        const user = await user_model_1.default.findById(id);
        if (!user)
            return undefined;
        return user.toObject();
    }
}
exports.authService = new AuthService();
