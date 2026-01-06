import bcrypt from 'bcrypt';
import { generateId } from '../utils/helper.util';
import { User } from '../types/user.type';
import { AppError } from '../errors/AppError';
import { signToken } from '../utils/jwt.util';

class AuthService {
    private users: User[] = [];

    constructor() {
        // Seed admin user for testing if needed
        // this.users.push({ id: 'admin-id', email: 'admin@test.com', password: 'hashedpassword', role: 'admin' });
    }

    async signup(userData: Omit<User, 'id'>): Promise<{ user: User; token: string }> {
        const existingUser = this.users.find((u) => u.email === userData.email);
        if (existingUser) {
            throw new AppError('User already exists', 400);
        }

        const hashedPassword = await bcrypt.hash(userData.password!, 12);

        const newUser: User = {
            id: generateId(),
            email: userData.email,
            password: hashedPassword,
            role: userData.role || 'user',
        };

        this.users.push(newUser);

        const token = signToken({ id: newUser.id, role: newUser.role });

        // Remove password from response
        const { password, ...userWithoutPassword } = newUser;

        return { user: userWithoutPassword as User, token };
    }

    async login(userData: Pick<User, 'email' | 'password'>): Promise<{ user: User; token: string }> {
        const user = this.users.find((u) => u.email === userData.email);

        if (!user || user.password === undefined) {
            throw new AppError('Invalid email or password', 401);
        }

        const isPasswordValid = await bcrypt.compare(userData.password!, user.password);

        if (!isPasswordValid) {
            throw new AppError('Invalid email or password', 401);
        }

        const token = signToken({ id: user.id, role: user.role });

        const { password, ...userWithoutPassword } = user;

        return { user: userWithoutPassword as User, token };
    }

    // Helper for other services to find user
    async findUserById(id: string): Promise<User | undefined> {
        return this.users.find((u) => u.id === id);
    }
}

export const authService = new AuthService();
