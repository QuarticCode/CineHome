import { Request, Response, NextFunction } from 'express';
import { AppDataSource } from '../data-source';
import { User } from '../models/User';

export const checkExpiration = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.cookies?.userId;

  if (!userId) {
    return res.redirect('/register');
  }

  const user = await AppDataSource.manager.findOne(User, {
    where: { id: parseInt(userId) },
  });

  if (!user) {
    return res.redirect('/register');
  }

  const now = new Date();
  const expiration = new Date(user.expired_date!);

  if (expiration < now) {
    return res.render('expired-message');
  }

  next();
};