import express from 'express';
import { listProducts, addProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import authMiddleware from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/', listProducts);
router.post('/', authMiddleware, addProduct);
router.put('/:id', authMiddleware, updateProduct);
router.delete('/:id', authMiddleware, deleteProduct);

export default router;
