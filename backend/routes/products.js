import express from 'express';
import { listProducts, getProduct, addProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import optionalAuthMiddleware from '../middleware/optionalAuthMiddleware.js';
const router = express.Router();

router.get('/', optionalAuthMiddleware, listProducts);
router.get('/:id', authMiddleware, getProduct);
router.post('/', authMiddleware, addProduct);
router.put('/:id', authMiddleware, updateProduct);
router.delete('/:id', authMiddleware, deleteProduct);

export default router;
