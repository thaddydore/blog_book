import { Router } from 'express';
import { createUser, login, getUser, updateUser, deleteUser, logout } from '../controller/user.js';
import { auth } from '../middleware/middleware.js';

const userRoute = Router();

userRoute
	.post('/', createUser)
	.get('/', auth, getUser)
	.put('/', auth, updateUser)
	.delete('/', auth, deleteUser)
	.post('/login', login)
	.post('/logout', auth, logout);

export { userRoute };
