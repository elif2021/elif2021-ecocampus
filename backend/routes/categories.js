import express from 'express';
import { listCategories, addCategory } from '../controllers/categoryController.js';
const router = express.Router();

router.get('/', listCategories);
router.post('/', addCategory);

export default router;
