import { Router } from 'express';
import { createOrder, getOrders, updateOrderStatus } from '../controllers/order.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Qualquer cliente pode criar um pedido (sem precisar de login)
router.post('/', createOrder);

// Só a equipe com login pode ver e gerenciar os pedidos 
router.get('/', authMiddleware, getOrders);
router.patch('/:id/status', authMiddleware, updateOrderStatus);

export default router;
