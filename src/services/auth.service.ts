import bcrypt from 'bcrypt';
import { generateId } from '../utils/helper.util';
import { User } from '../types/user.type';
import UserModel from '../models/user.model';
import { AppError } from '../errors/AppError';
import { signToken } from '../utils/jwt.util';

class AuthService {




    async register(userData: Omit<User, 'id'>): Promise<{ user: User; token: string }> {
        const existingUser = await UserModel.findOne({ email: userData.email });
        if (existingUser) {
            throw new AppError('User already exists', 400);
        }

        const hashedPassword = await bcrypt.hash(userData.password!, 12);

        const newUser = await UserModel.create({
            email: userData.email,
            password: hashedPassword,
            role: userData.role || 'user',
        });

        const token = signToken({ id: newUser.id, role: newUser.role });

        // Remove password from response
        const userWithoutPassword = newUser.toObject();
        delete userWithoutPassword.password;

        return { user: userWithoutPassword as unknown as User, token };
    }

    async login(userData: Pick<User, 'email' | 'password'>): Promise<{ user: User; token: string }> {
        const user = await UserModel.findOne({ email: userData.email }).select('+password');

        if (!user || user.password === undefined) {
            throw new AppError('Invalid email or password', 401);
        }

        const isPasswordValid = await bcrypt.compare(userData.password!, user.password);

        if (!isPasswordValid) {
            throw new AppError('Invalid email or password', 401);
        }

        const token = signToken({ id: user.id, role: user.role });

        const userWithoutPassword = user.toObject();
        delete userWithoutPassword.password;

        return { user: userWithoutPassword as unknown as User, token };
    }

    // Helper for other services to find user
    async findUserById(id: string): Promise<User | undefined> {
        const user = await UserModel.findById(id);
        if (!user) return undefined;
        return user.toObject() as unknown as User;
    }
}

export const authService = new AuthService();
