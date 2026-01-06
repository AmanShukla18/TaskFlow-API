"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.restrictTo = exports.protect = void 0;
const jwt_util_1 = require("../utils/jwt.util");
const AppError_1 = require("../errors/AppError");
const protect = (req, res, next) => {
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
    // In a real DB scenario, we would check if user still exists. 
    // For now, we trust the token payload as long as it verifies.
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
