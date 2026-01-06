"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const task_controller_1 = require("../controllers/task.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const router = express_1.default.Router();
router.use(auth_middleware_1.protect);
router.route('/')
    .get(task_controller_1.getAllTasks)
    .post((0, validate_middleware_1.validate)(['title', 'description']), task_controller_1.createTask);
router.route('/:id')
    .get(task_controller_1.getTask)
    .patch(task_controller_1.updateTask)
    .delete(task_controller_1.deleteTask);
exports.default = router;
