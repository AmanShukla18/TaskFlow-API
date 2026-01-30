"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.restrictTo = exports.protect = void 0;
const jwt_util_1 = require("../utils/jwt.util");
const AppError_1 = require("../errors/AppError");
const auth_service_1 = require("../services/auth.service");
const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token) {
        return next(new AppError_1.AppError('You are not logged in! Please log in to get access.', 401));
    }
    const decoded = (0, jwt_util_1.verifyToken)(token);
    if (!decoded) {
        return next(new AppError_1.AppError('Invalid token or token expired', 401));
    }
    // Check if user still exists
    const user = await auth_service_1.authService.findUserById(decoded.id);
    if (!user) {
        return next(new AppError_1.AppError('The user belonging to this token no longer does exist.', 401));
    }
    req.user = decoded;
    next();
};
exports.protect = protect;
const restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return next(new AppError_1.AppError('You do not have permission to perform this action', 403));
        }
        next();
    };
};
exports.restrictTo = restrictTo;
