import express from 'express';
import { register, login } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';

const router = express.Router();

router.post('/register', validate(['email', 'password']), register);
router.post('/login', validate(['email', 'password']), login);

export default router;
