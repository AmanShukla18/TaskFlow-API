"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const helper_util_1 = require("../utils/helper.util");
const AppError_1 = require("../errors/AppError");
const jwt_util_1 = require("../utils/jwt.util");
class AuthService {
    constructor() {
        this.users = [];
        // Seed admin user for testing if needed
        // this.users.push({ id: 'admin-id', email: 'admin@test.com', password: 'hashedpassword', role: 'admin' });
    }
    async signup(userData) {
        const existingUser = this.users.find((u) => u.email === userData.email);
        if (existingUser) {
            throw new AppError_1.AppError('User already exists', 400);
        }
        const hashedPassword = await bcrypt_1.default.hash(userData.password, 12);
        const newUser = {
            id: (0, helper_util_1.generateId)(),
            email: userData.email,
            password: hashedPassword,
            role: userData.role || 'user',
        };
        this.users.push(newUser);
        const token = (0, jwt_util_1.signToken)({ id: newUser.id, role: newUser.role });
        // Remove password from response
        const { password, ...userWithoutPassword } = newUser;
        return { user: userWithoutPassword, token };
    }
    async login(userData) {
        const user = this.users.find((u) => u.email === userData.email);
        if (!user || user.password === undefined) {
            throw new AppError_1.AppError('Invalid email or password', 401);
        }
        const isPasswordValid = await bcrypt_1.default.compare(userData.password, user.password);
        if (!isPasswordValid) {
            throw new AppError_1.AppError('Invalid email or password', 401);
        }
        const token = (0, jwt_util_1.signToken)({ id: user.id, role: user.role });
        const { password, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    }
    // Helper for other services to find user
    async findUserById(id) {
        return this.users.find((u) => u.id === id);
    }
}
exports.authService = new AuthService();
