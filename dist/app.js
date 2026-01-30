"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const AppError_1 = require("./errors/AppError");
const rateLimit_middleware_1 = require("./middlewares/rateLimit.middleware");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const task_routes_1 = __importDefault(require("./routes/task.routes"));
const app = (0, express_1.default)();
// Global Middlewares
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Health Check (Should be before rate limiting and other heavy middleware)
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'TaskFlow API is running' });
});
// Apply Rate Limiting (API routes only)
app.use('/api', rateLimit_middleware_1.rateLimitMiddleware);
// Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/tasks', task_routes_1.default);
// Log Routes (Dev only)
if (process.env.NODE_ENV === 'development') {
    // Check if _router is available (it might not be if no routes call it yet, though here we have routes)
    if (app._router && app._router.stack) {
        console.log('Available Routes:');
        app._router.stack.forEach((r) => {
            if (r.route && r.route.path) {
                console.log(r.route.path);
            }
            else if (r.name === 'router') {
                console.log(`Router mounted`);
            }
        });
    }
}
// 404 Handler
app.use((req, res, next) => {
    next(new AppError_1.AppError(`Route not found: ${req.originalUrl}`, 404));
});
// Global Error Handler
app.use((err, req, res, next) => {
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
exports.default = app;
