import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

// Captura erros não tratados nas rotas e retorna uma resposta no formato padrão
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.stack);

  const status = err.status || 500;
  const message = err.message || 'Algo deu errado. Tente novamente mais tarde.';

  res.status(status).json({
    error: true,
    message,
    // Só mostra o stacktrace em desenvolvimento pra não expor internos em prod
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};
