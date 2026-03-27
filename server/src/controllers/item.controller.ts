import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

import { itemSchema } from '../utils/validators';

const prisma = new PrismaClient();

export const getAllItems = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await prisma.item.findMany();
    res.json(items);
  } catch (err) { next(err); }
};

export const createItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = itemSchema.parse(req.body);
    const item = await prisma.item.create({
      data: validatedData
    });
    res.status(201).json(item);
  } catch (err) { next(err); }
};

export const updateItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { name, description, price, imageUrl, available, categoryId } = req.body;
    const item = await prisma.item.update({
      where: { id },
      data: { name, description, price, imageUrl, available, categoryId }
    });
    res.json(item);
  } catch (err) { next(err); }
};

export const deleteItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await prisma.item.delete({ where: { id } });
    res.status(204).send();
  } catch (err) { next(err); }
};
