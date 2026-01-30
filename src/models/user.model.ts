import mongoose, { Schema, Document } from 'mongoose';
import { UserRole } from '../types/user.type';

export interface IUser extends Document {
    email: string;
    password?: string; // Optional because we might select -password
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema: Schema = new Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: Object.values(UserRole), // Ensure UserRole matches your existing type
            default: UserRole.USER,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<IUser>('User', userSchema);
