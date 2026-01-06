"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskService = void 0;
const helper_util_1 = require("../utils/helper.util");
const AppError_1 = require("../errors/AppError");
class TaskService {
    constructor() {
        this.tasks = [];
    }
    async createTask(taskData, ownerId) {
        const newTask = {
            id: (0, helper_util_1.generateId)(),
            title: taskData.title,
            description: taskData.description,
            status: 'pending',
            ownerId,
            createdAt: new Date(),
        };
        this.tasks.push(newTask);
        return newTask;
    }
    async getAllTasks(ownerId) {
        return this.tasks.filter((task) => task.ownerId === ownerId);
    }
    async getTask(taskId, ownerId) {
        const task = this.tasks.find((task) => task.id === taskId);
        if (!task) {
            throw new AppError_1.AppError('Task not found', 404);
        }
        if (task.ownerId !== ownerId) {
            throw new AppError_1.AppError('You are not authorized to access this task', 403);
        }
        return task;
    }
    async updateTask(taskId, ownerId, updates) {
        const taskIndex = this.tasks.findIndex((task) => task.id === taskId);
        if (taskIndex === -1) {
            throw new AppError_1.AppError('Task not found', 404);
        }
        if (this.tasks[taskIndex].ownerId !== ownerId) {
            throw new AppError_1.AppError('You are not authorized to update this task', 403);
        }
        const updatedTask = {
            ...this.tasks[taskIndex],
            ...updates,
        };
        this.tasks[taskIndex] = updatedTask;
        return updatedTask;
    }
    async deleteTask(taskId, ownerId) {
        const taskIndex = this.tasks.findIndex((task) => task.id === taskId);
        if (taskIndex === -1) {
            throw new AppError_1.AppError('Task not found', 404);
        }
        if (this.tasks[taskIndex].ownerId !== ownerId) {
            throw new AppError_1.AppError('You are not authorized to delete this task', 403);
        }
        this.tasks.splice(taskIndex, 1);
    }
}
exports.taskService = new TaskService();
