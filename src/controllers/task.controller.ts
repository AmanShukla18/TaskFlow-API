import { Request, Response, NextFunction } from 'express';
import { taskService } from '../services/task.service';
import { asyncHandler } from '../middlewares/asyncHandler.middleware';

export const createTask = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { title, description } = req.body;
    const ownerId = req.user!.id; // req.user is guaranteed by protect middleware

    const task = await taskService.createTask({ title, description }, ownerId);

    res.status(201).json({
        status: 'success',
        data: {
            task,
        },
    });
});

export const getAllTasks = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const ownerId = req.user!.id;

    const tasks = await taskService.getAllTasks(ownerId);

    res.status(200).json({
        status: 'success',
        results: tasks.length,
        data: {
            tasks,
        },
    });
});

export const getTask = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const taskId = req.params.id;
    const ownerId = req.user!.id;

    const task = await taskService.getTask(taskId, ownerId);

    res.status(200).json({
        status: 'success',
        data: {
            task,
        },
    });
});

export const updateTask = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const taskId = req.params.id;
    const ownerId = req.user!.id;
    const updates = req.body;

    const task = await taskService.updateTask(taskId, ownerId, updates);

    res.status(200).json({
        status: 'success',
        data: {
            task,
        },
    });
});

export const deleteTask = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const taskId = req.params.id;
    const ownerId = req.user!.id;

    await taskService.deleteTask(taskId, ownerId);

    res.status(204).json({
        status: 'success',
        data: null,
    });
});
