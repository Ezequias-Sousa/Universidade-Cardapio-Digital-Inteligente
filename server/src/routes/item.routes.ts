import { Router } from 'express';
import { getAllItems, createItem, updateItem, deleteItem } from '../controllers/item.controller';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', getAllItems);
router.post('/', authMiddleware, adminMiddleware, createItem);
router.put('/:id', authMiddleware, adminMiddleware, updateItem);
router.delete('/:id', authMiddleware, adminMiddleware, deleteItem);

export default router;
