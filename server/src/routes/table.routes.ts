import { Router } from 'express';
import { getAllTables, createTable, getTableByNumber } from '../controllers/table.controller';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', authMiddleware, getAllTables);
router.get('/:number', getTableByNumber);
router.post('/', authMiddleware, adminMiddleware, createTable);

export default router;
