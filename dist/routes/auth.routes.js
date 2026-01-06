"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_controller_1 = require("../controllers/auth.controller");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const router = express_1.default.Router();
router.post('/signup', (0, validate_middleware_1.validate)(['email', 'password']), auth_controller_1.signup);
router.post('/login', (0, validate_middleware_1.validate)(['email', 'password']), auth_controller_1.login);
exports.default = router;
