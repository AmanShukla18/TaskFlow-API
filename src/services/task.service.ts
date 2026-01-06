import { generateId } from '../utils/helper.util';
import { Task } from '../types/task.type';
import { AppError } from '../errors/AppError';

class TaskService {
    private tasks: Task[] = [];

    async createTask(taskData: Pick<Task, 'title' | 'description'>, ownerId: string): Promise<Task> {
        const newTask: Task = {
            id: generateId(),
            title: taskData.title,
            description: taskData.description,
            status: 'pending',
            ownerId,
            createdAt: new Date(),
        };

        this.tasks.push(newTask);
        return newTask;
    }

    async getAllTasks(ownerId: string): Promise<Task[]> {
        return this.tasks.filter((task) => task.ownerId === ownerId);
    }

    async getTask(taskId: string, ownerId: string): Promise<Task> {
        const task = this.tasks.find((task) => task.id === taskId);

        if (!task) {
            throw new AppError('Task not found', 404);
        }

        if (task.ownerId !== ownerId) {
            throw new AppError('You are not authorized to access this task', 403);
        }

        return task;
    }

    async updateTask(
        taskId: string,
        ownerId: string,
        updates: Partial<Pick<Task, 'title' | 'description' | 'status'>>
    ): Promise<Task> {
        const taskIndex = this.tasks.findIndex((task) => task.id === taskId);

        if (taskIndex === -1) {
            throw new AppError('Task not found', 404);
        }

        if (this.tasks[taskIndex].ownerId !== ownerId) {
            throw new AppError('You are not authorized to update this task', 403);
        }

        const updatedTask = {
            ...this.tasks[taskIndex],
            ...updates,
        };

        this.tasks[taskIndex] = updatedTask;
        return updatedTask;
    }

    async deleteTask(taskId: string, ownerId: string): Promise<void> {
        const taskIndex = this.tasks.findIndex((task) => task.id === taskId);

        if (taskIndex === -1) {
            throw new AppError('Task not found', 404);
        }

        if (this.tasks[taskIndex].ownerId !== ownerId) {
            throw new AppError('You are not authorized to delete this task', 403);
        }

        this.tasks.splice(taskIndex, 1);
    }
}

export const taskService = new TaskService();
