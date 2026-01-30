export enum UserRole {
    USER = 'user',
    ADMIN = 'admin',
}

export interface User {
    id: string;
    email: string;
    password?: string; // Optional because we might return user object without password
    role: UserRole;
}
