import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

export const validate = (requiredFields: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const missingFields = requiredFields.filter((field) => !req.body[field]);

        if (missingFields.length > 0) {
            return next(
                new AppError(`Missing required fields: ${missingFields.join(', ')}`, 400)
            );
        }

        next();
    };
};
