import { Router } from 'express';
import { getAllItems, createItem, updateItem, deleteItem } from '../controllers/item.controller';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * /items:
 *   get:
 *     summary: Retorna todos os itens do cardápio
 *     tags: [Items]
 *     responses:
 *       200:
 *         description: Lista de itens
 */
router.get('/', getAllItems);

/**
 * @swagger
 * /items:
 *   post:
 *     summary: Cria um novo item (Admin)
 *     tags: [Items]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Item criado
 */
router.post('/', authMiddleware, adminMiddleware, createItem);

router.put('/:id', authMiddleware, adminMiddleware, updateItem);
router.delete('/:id', authMiddleware, adminMiddleware, deleteItem);

export default router;
