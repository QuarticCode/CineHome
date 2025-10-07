import { Request, Response, NextFunction } from 'express';
import { AppDataSource } from '../data-source';
import { User } from '../models/User';

export const checkIsAdmin = async (req: Request, res: Response, next: NextFunction) => {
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

  if (user.is_admin) {
    return res.render('admin');
  } else {
    res.redirect("/")
  }

  next();
};