"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const auth_service_1 = require("../services/auth.service");
const asyncHandler_middleware_1 = require("../middlewares/asyncHandler.middleware");
exports.register = (0, asyncHandler_middleware_1.asyncHandler)(async (req, res, next) => {
    const { email, password, role } = req.body;
    const { user, token } = await auth_service_1.authService.register({ email, password, role });
    res.status(201).json({
        status: 'success',
        token,
        data: {
            user,
        },
    });
});
exports.login = (0, asyncHandler_middleware_1.asyncHandler)(async (req, res, next) => {
    const { email, password } = req.body;
    const { user, token } = await auth_service_1.authService.login({ email, password });
    res.status(200).json({
        status: 'success',
        token,
        data: {
            user,
        },
    });
});
