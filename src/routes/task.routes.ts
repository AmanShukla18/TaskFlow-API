import express from 'express';
import {
    createTask,
    getAllTasks,
    getTask,
    updateTask,
    deleteTask,
} from '../controllers/task.controller';
import { protect } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getAllTasks)
    .post(validate(['title', 'description']), createTask);

router.route('/:id')
    .get(getTask)
    .patch(updateTask)
    .delete(deleteTask);

export default router;
