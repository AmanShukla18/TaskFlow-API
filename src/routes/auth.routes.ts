import express from 'express';
import { signup, login } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';

const router = express.Router();

router.post('/signup', validate(['email', 'password']), signup);
router.post('/login', validate(['email', 'password']), login);

export default router;
