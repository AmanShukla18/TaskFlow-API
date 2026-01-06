"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.getTask = exports.getAllTasks = exports.createTask = void 0;
const task_service_1 = require("../services/task.service");
const asyncHandler_middleware_1 = require("../middlewares/asyncHandler.middleware");
exports.createTask = (0, asyncHandler_middleware_1.asyncHandler)(async (req, res, next) => {
    const { title, description } = req.body;
    const ownerId = req.user.id; // req.user is guaranteed by protect middleware
    const task = await task_service_1.taskService.createTask({ title, description }, ownerId);
    res.status(201).json({
        status: 'success',
        data: {
            task,
        },
    });
});
exports.getAllTasks = (0, asyncHandler_middleware_1.asyncHandler)(async (req, res, next) => {
    const ownerId = req.user.id;
    const tasks = await task_service_1.taskService.getAllTasks(ownerId);
    res.status(200).json({
        status: 'success',
        results: tasks.length,
        data: {
            tasks,
        },
    });
});
exports.getTask = (0, asyncHandler_middleware_1.asyncHandler)(async (req, res, next) => {
    const taskId = req.params.id;
    const ownerId = req.user.id;
    const task = await task_service_1.taskService.getTask(taskId, ownerId);
    res.status(200).json({
        status: 'success',
        data: {
            task,
        },
    });
});
exports.updateTask = (0, asyncHandler_middleware_1.asyncHandler)(async (req, res, next) => {
    const taskId = req.params.id;
    const ownerId = req.user.id;
    const updates = req.body;
    const task = await task_service_1.taskService.updateTask(taskId, ownerId, updates);
    res.status(200).json({
        status: 'success',
        data: {
            task,
        },
    });
});
exports.deleteTask = (0, asyncHandler_middleware_1.asyncHandler)(async (req, res, next) => {
    const taskId = req.params.id;
    const ownerId = req.user.id;
    await task_service_1.taskService.deleteTask(taskId, ownerId);
    res.status(204).json({
        status: 'success',
        data: null,
    });
});
