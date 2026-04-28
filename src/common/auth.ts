import bcrypt from 'bcrypt';
import jwt, { type JwtPayload } from 'jsonwebtoken';

import { JWT_SECRET_KEY } from './config.js';
import type { AdminEntity, AuthTokenPayload } from '../types.js';

const SALT_ROUNDS = 10;

const hashPassword = async (password: string): Promise<{ hash: string; salt: string }> => {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  const hash = await bcrypt.hash(password, salt);

  return { hash, salt };
};

const comparePassword = async (password: string, passwordHash: string): Promise<boolean> =>
  bcrypt.compare(password, passwordHash);

const signToken = (admin: AdminEntity): string =>
  jwt.sign({ id: admin.id, login: admin.login }, JWT_SECRET_KEY, { expiresIn: '1h' });

const isTokenPayload = (payload: string | JwtPayload): payload is JwtPayload & AuthTokenPayload =>
  typeof payload !== 'string' &&
  typeof payload['id'] === 'string' &&
  typeof payload['login'] === 'string';

const verifyToken = (token: string): AuthTokenPayload | null => {
  try {
    const payload = jwt.verify(token, JWT_SECRET_KEY);
    if (!isTokenPayload(payload)) {
      return null;
    }

    return {
      id: payload.id,
      login: payload.login,
    };
  } catch {
    return null;
  }
};

export { hashPassword, comparePassword, signToken, verifyToken };
