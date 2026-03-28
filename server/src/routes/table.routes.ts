import { Router } from 'express';
import { getAllTables, createTable, getTableByNumber } from '../controllers/table.controller';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * /tables:
 *   get:
 *     summary: Retorna todas as mesas
 *     tags: [Tables]
 *     responses:
 *       200:
 *         description: Lista de mesas
 */
router.get('/', getAllTables);

/**
 * @swagger
 * /tables/{number}:
 *   get:
 *     summary: Retorna uma mesa pelo número
 *     tags: [Tables]
 *     parameters:
 *       - in: path
 *         name: number
 *         required: true
 *         schema:
 *           type: integer
 */
router.get('/:number', getTableByNumber);

/**
 * @swagger
 * /tables:
 *   post:
 *     summary: Cria uma nova mesa (Admin)
 *     tags: [Tables]
 *     security:
 *       - bearerAuth: []
 */
router.post('/', authMiddleware, adminMiddleware, createTable);

export default router;
