import { Task } from '../types/task.type';
import TaskModel from '../models/task.model';
import { AppError } from '../errors/AppError';

class TaskService {


    async createTask(taskData: Pick<Task, 'title' | 'description'>, userId: string): Promise<Task> {
        const newTask = await TaskModel.create({
            title: taskData.title,
            description: taskData.description,
            status: 'pending',
            userId,
        });

        // Map _id to id
        const taskObj = newTask.toObject();
        return { ...taskObj, id: taskObj._id.toString() } as unknown as Task;
    }

    async getAllTasks(userId: string): Promise<Task[]> {
        const tasks = await TaskModel.find({ userId });
        return tasks.map(t => {
            const obj = t.toObject();
            return { ...obj, id: obj._id.toString() } as unknown as Task;
        });
    }

    async getTask(taskId: string, userId: string): Promise<Task> {
        const task = await TaskModel.findOne({ _id: taskId, userId });

        if (!task) {
            throw new AppError('Task not found', 404);
        }

        const obj = task.toObject();
        return { ...obj, id: obj._id.toString() } as unknown as Task;
    }

    async updateTask(
        taskId: string,
        userId: string,
        updates: Partial<Pick<Task, 'title' | 'description' | 'status'>>
    ): Promise<Task> {
        const task = await TaskModel.findOneAndUpdate(
            { _id: taskId, userId },
            updates,
            { new: true, runValidators: true }
        );

        if (!task) {
            throw new AppError('Task not found', 404);
        }

        const obj = task.toObject();
        return { ...obj, id: obj._id.toString() } as unknown as Task;
    }

    async deleteTask(taskId: string, userId: string): Promise<void> {
        const result = await TaskModel.deleteOne({ _id: taskId, userId });

        if (result.deletedCount === 0) {
            throw new AppError('Task not found', 404);
        }
    }
}

export const taskService = new TaskService();
