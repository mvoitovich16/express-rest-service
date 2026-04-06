import type { Request } from 'express';

const getParam = (req: Request, key: string): string | null => {
  const value = req.params[key];
  return typeof value === 'string' ? value : null;
};

const getBodyString = (req: Request, key: string): string | null => {
  const body = req.body as Record<string, unknown>;
  const value = body[key];
  return typeof value === 'string' ? value : null;
};

const getQueryString = (req: Request, key: string): string | null => {
  const value = req.query[key];
  return typeof value === 'string' ? value : null;
};

export { getParam, getBodyString, getQueryString };
