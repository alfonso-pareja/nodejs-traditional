import jwt from 'jsonwebtoken';
import { UnauthorizedError } from '../errors/UnauthorizedError';
import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env.config';

export const AuthMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new UnauthorizedError();
  }

  const token = authHeader.split(' ')[1];

  try {
    jwt.verify(token, env.JWT_SECRET);
    next();
  } catch {
    next(new UnauthorizedError());
  }
};
