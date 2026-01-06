"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const AppError_1 = require("../errors/AppError");
const validate = (requiredFields) => {
    return (req, res, next) => {
        const missingFields = requiredFields.filter((field) => !req.body[field]);
        if (missingFields.length > 0) {
            return next(new AppError_1.AppError(`Missing required fields: ${missingFields.join(', ')}`, 400));
        }
        next();
    };
};
exports.validate = validate;
