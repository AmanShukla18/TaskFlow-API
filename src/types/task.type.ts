export enum TaskStatus {
    TODO = 'pending',
    IN_PROGRESS = 'in-progress',
    DONE = 'done',
}

export interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    userId: string;
    createdAt: Date;
}
