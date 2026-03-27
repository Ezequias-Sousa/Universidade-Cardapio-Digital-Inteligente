import { Router } from 'express';
import authRoutes from './auth.routes';
import categoryRoutes from './category.routes';
import itemRoutes from './item.routes';
import tableRoutes from './table.routes';
import orderRoutes from './order.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
router.use('/items', itemRoutes);
router.use('/tables', tableRoutes);
router.use('/orders', orderRoutes);

export default router;
