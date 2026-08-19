import { NextFunction, Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import { AppError } from '../utils/AppError';

// Central place where every error thrown (or passed to `next`) in the app
// ends up. Keeps response shape consistent and never leaks stack traces.
export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
) {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details ? { errors: err.details } : {}),
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      res.status(409).json({ success: false, message: 'Registro já existe.' });
      return;
    }
    if (err.code === 'P2025') {
      res.status(404).json({ success: false, message: 'Recurso não encontrado.' });
      return;
    }
  }

  // Anything unexpected: log the real error server-side, never in the response.
  console.error(`[unhandled_error] ${req.method} ${req.originalUrl}`, err);

  res.status(500).json({
    success: false,
    message: 'Erro interno do servidor.',
  });
}

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    message: `Rota ${req.method} ${req.originalUrl} não encontrada.`,
  });
}
