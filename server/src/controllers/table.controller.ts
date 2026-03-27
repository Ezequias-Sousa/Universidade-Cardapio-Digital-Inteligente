import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllTables = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tables = await prisma.table.findMany();
    res.json(tables);
  } catch (err) { next(err); }
};

export const createTable = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { number } = req.body;
    // Em um cenário real, o qrCodeUrl seria gerado aqui apontando para a URL do front
    const qrCodeUrl = `https://bistro-front.vercel.app/mesa/${number}`;
    const table = await prisma.table.create({ data: { number, qrCodeUrl } });
    res.status(201).json(table);
  } catch (err) { next(err); }
};

export const getTableByNumber = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { number } = req.params;
    const table = await prisma.table.findUnique({ where: { number: parseInt(number) } });
    if (!table) return res.status(404).json({ error: 'Mesa não encontrada' });
    res.json(table);
  } catch (err) { next(err); }
};
