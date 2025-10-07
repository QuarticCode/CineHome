import { Request, Response, NextFunction } from 'express';
import { AppDataSource } from '../data-source';
import { User } from '../models/User';

export const checkUser = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.cookies?.userId;

  if (!userId) {
    return res.redirect('/register'); // No hay cookie, redirige
  }

  const user = await AppDataSource.manager.findOne(User, {
    where: { id: parseInt(userId) },
  });

  if (!user) {
    return res.redirect('/register'); // ID inválido, redirige
  }

  // Usuario válido, continúa
  next();
};