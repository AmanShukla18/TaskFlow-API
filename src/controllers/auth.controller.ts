import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import { asyncHandler } from '../middlewares/asyncHandler.middleware';

export const register = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { email, password, role } = req.body;

    const { user, token } = await authService.register({ email, password, role });

    res.status(201).json({
        status: 'success',
        token,
        data: {
            user,
        },
    });
});

export const login = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    const { user, token } = await authService.login({ email, password });

    res.status(200).json({
        status: 'success',
        token,
        data: {
            user,
        },
    });
});
