import type { NextFunction, Request, Response } from 'express';

import { verifyToken } from './auth.js';
import type { AdminEntity, AuthTokenPayload } from '../types.js';
import * as adminsService from '../resources/admins/admin.service.js';

type AuthenticatedRequest = Request & {
  auth?: AuthTokenPayload;
  admin?: AdminEntity;
};

const isPublicRoute = (req: Request): boolean =>
  req.path === '/' || (req.path === '/login' && req.method === 'POST');

const requireAuthorizationHeader = (req: Request, res: Response, next: NextFunction): void => {
  if (isPublicRoute(req)) {
    next();
    return;
  }

  const authorizationHeader = req.header('Authorization');
  if (!authorizationHeader) {
    res.status(401).json({ message: 'Authorization header is required' });
    return;
  }

  const [scheme, token] = authorizationHeader.split(' ');
  if (scheme !== 'Bearer' || !token) {
    res.status(401).json({ message: 'Authorization header must use Bearer scheme' });
    return;
  }

  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ message: 'Invalid JWT token' });
    return;
  }

  const authenticatedRequest = req as AuthenticatedRequest;
  authenticatedRequest.auth = payload;
  next();
};

const authorizeAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  if (isPublicRoute(req)) {
    next();
    return;
  }

  const authenticatedRequest = req as AuthenticatedRequest;
  const auth = authenticatedRequest.auth;
  if (!auth) {
    res.status(401).json({ message: 'Invalid JWT token' });
    return;
  }

  try {
    const admin = await adminsService.getByIdAndLogin(auth.id, auth.login);
    if (!admin) {
      res.status(403).json({ message: 'Forbidden' });
      return;
    }

    authenticatedRequest.admin = admin;
    next();
  } catch (error) {
    next(error);
  }
};

export { requireAuthorizationHeader, authorizeAdmin };
