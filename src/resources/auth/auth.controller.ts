import type { Request, Response } from 'express';

import { comparePassword, signToken } from '../../common/auth.js';
import { getBodyString } from '../../common/request.utils.js';
import * as adminsService from '../admins/admin.service.js';

const login = async (req: Request, res: Response): Promise<void> => {
  const loginValue = getBodyString(req, 'login');
  const password = getBodyString(req, 'password');

  if (!loginValue || !password) {
    res.status(400).json({ message: 'login and password are required' });
    return;
  }

  const admin = await adminsService.getByLogin(loginValue);
  if (!admin) {
    res.status(403).json({ message: 'Invalid login or password' });
    return;
  }

  const isPasswordValid = await comparePassword(password, admin.password);
  if (!isPasswordValid) {
    res.status(403).json({ message: 'Invalid login or password' });
    return;
  }

  res.json({ token: signToken(admin) });
};

export { login };
