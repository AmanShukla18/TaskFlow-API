import express, { Request, Response, NextFunction } from 'express';
import { AppError } from './errors/AppError';
import { rateLimitMiddleware } from './middlewares/rateLimit.middleware';
import authRoutes from './routes/auth.routes';
import taskRoutes from './routes/task.routes';

const app = express();

// Global Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Health Check (Should be before rate limiting and other heavy middleware)
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'TaskFlow API is running' });
});

// Apply Rate Limiting (API routes only)
app.use('/api', rateLimitMiddleware);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Log Routes (Dev only)
if (process.env.NODE_ENV === 'development') {
    // Check if _router is available (it might not be if no routes call it yet, though here we have routes)
    if (app._router && app._router.stack) {
        console.log('Available Routes:');
        app._router.stack.forEach((r: any) => {
            if (r.route && r.route.path) {
                console.log(r.route.path);
            } else if (r.name === 'router') {
                console.log(`Router mounted`);
            }
        });
    }
}

// 404 Handler
app.use((req, res, next) => {
    next(new AppError(`Route not found: ${req.originalUrl}`, 404));
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    // Ensure err is an object
    const error = err || {};

    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';

    res.status(statusCode).json({
        status: 'error',
        statusCode,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
    });
});

export default app;
