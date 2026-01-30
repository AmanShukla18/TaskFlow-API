"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskService = void 0;
const task_model_1 = __importDefault(require("../models/task.model"));
const AppError_1 = require("../errors/AppError");
class TaskService {
    async createTask(taskData, userId) {
        const newTask = await task_model_1.default.create({
            title: taskData.title,
            description: taskData.description,
            status: 'pending',
            userId,
        });
        // Map _id to id
        const taskObj = newTask.toObject();
        return { ...taskObj, id: taskObj._id.toString() };
    }
    async getAllTasks(userId) {
        const tasks = await task_model_1.default.find({ userId });
        return tasks.map(t => {
            const obj = t.toObject();
            return { ...obj, id: obj._id.toString() };
        });
    }
    async getTask(taskId, userId) {
        const task = await task_model_1.default.findOne({ _id: taskId, userId });
        if (!task) {
            throw new AppError_1.AppError('Task not found', 404);
        }
        const obj = task.toObject();
        return { ...obj, id: obj._id.toString() };
    }
    async updateTask(taskId, userId, updates) {
        const task = await task_model_1.default.findOneAndUpdate({ _id: taskId, userId }, updates, { new: true, runValidators: true });
        if (!task) {
            throw new AppError_1.AppError('Task not found', 404);
        }
        const obj = task.toObject();
        return { ...obj, id: obj._id.toString() };
    }
    async deleteTask(taskId, userId) {
        const result = await task_model_1.default.deleteOne({ _id: taskId, userId });
        if (result.deletedCount === 0) {
            throw new AppError_1.AppError('Task not found', 404);
        }
    }
}
exports.taskService = new TaskService();
