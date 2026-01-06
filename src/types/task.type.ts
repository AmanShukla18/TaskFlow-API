export interface Task {
    id: string;
    title: string;
    description: string;
    status: 'pending' | 'in-progress' | 'done';
    ownerId: string;
    createdAt: Date;
}
