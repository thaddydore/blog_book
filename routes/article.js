import { Router } from 'express';
import {
	createArticle,
	getArticle,
	getArticleById,
	deleteArticleById,
	updateArticleById,
} from '../controller/article.js';
import { auth } from '../middleware/middleware.js';

const articleRoute = Router();

articleRoute
	.post('/', auth, createArticle)
	.get('/', auth, getArticle)
	.put('/:id', auth, updateArticleById)
	.get('/:id', auth, getArticleById)
	.delete('/:id', auth, deleteArticleById);

export { articleRoute };
