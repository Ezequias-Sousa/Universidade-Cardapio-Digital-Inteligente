import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Cria um novo pedido a partir dos itens selecionados pelo cliente
export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Espera receber: tableId e items: [{ itemId, quantity, notes }]
    const { tableId, items } = req.body;

    let total = 0;
    const orderItemsData = [];

    // Busca o preço atual de cada item no banco antes de salvar
    for (const item of items) {
      const dbItem = await prisma.item.findUnique({ where: { id: item.itemId } });
      if (!dbItem) continue;

      total += dbItem.price * item.quantity;
      orderItemsData.push({
        itemId: item.itemId,
        quantity: item.quantity,
        notes: item.notes,
        price: dbItem.price
      });
    }

    const order = await prisma.order.create({
      data: {
        tableId,
        total,
        status: 'pending',
        items: {
          create: orderItemsData
        }
      },
      include: { items: { include: { item: true } } }
    });

    res.status(201).json(order);
  } catch (err) { next(err); }
};

// Lista os pedidos, com opção de filtrar por status (ex: pending, done)
export const getOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status } = req.query;
    const orders = await prisma.order.findMany({
      where: status ? { status: String(status) } : {},
      include: { table: true, items: { include: { item: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(orders);
  } catch (err) { next(err); }
};

// Atualiza o status de um pedido (ex: pending → preparing → done)
export const updateOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await prisma.order.update({
      where: { id },
      data: { status }
    });
    res.json(order);
  } catch (err) { next(err); }
};
