import fs from 'fs';
import path from 'path';

import type { ErrorRequestHandler, Request } from 'express';
import morgan from 'morgan';
import { createLogger, format, transports } from 'winston';

const logsDirectoryPath = path.resolve(process.cwd(), 'logs');

fs.mkdirSync(logsDirectoryPath, { recursive: true });

const appLogger = createLogger({
  level: 'info',
  format: format.combine(format.timestamp(), format.errors({ stack: true }), format.json()),
  transports: [
    new transports.File({ filename: path.join(logsDirectoryPath, 'error.log'), level: 'error' }),
    new transports.File({ filename: path.join(logsDirectoryPath, 'app.log') }),
  ],
});

if (process.env['NODE_ENV'] !== 'production') {
  appLogger.add(
    new transports.Console({
      format: format.combine(format.colorize(), format.simple()),
    }),
  );
}

const SENSITIVE_FIELDS = new Set(['password', 'token']);

const sanitizeForLogs = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeForLogs(item));
  }

  if (value && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>).map(([key, currentValue]) => [
      key,
      SENSITIVE_FIELDS.has(key) ? '[redacted]' : sanitizeForLogs(currentValue),
    ]);

    return Object.fromEntries(entries);
  }

  return value;
};

const safeStringify = (value: unknown): string => {
  try {
    return JSON.stringify(sanitizeForLogs(value ?? null));
  } catch {
    return '"[unserializable]"';
  }
};

const serializeError = (value: unknown): Record<string, unknown> => {
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: value.stack,
    };
  }

  return {
    value,
  };
};

morgan.token('query', (req: Request) => safeStringify(req.query));
morgan.token('body', (req: Request) => safeStringify(req.body));

const requestLogger = morgan(':method :url :status query=:query body=:body - :response-time ms', {
  stream: {
    write: (message: string): void => {
      appLogger.info(message.trim());
    },
  },
});

const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  appLogger.error('Unhandled application error', {
    method: req.method,
    url: req.originalUrl,
    query: sanitizeForLogs(req.query),
    body: sanitizeForLogs(req.body),
    statusCode: 500,
    error: serializeError(error),
  });

  if (res.headersSent) {
    next(error);
    return;
  }

  res.status(500).json({ message: 'Internal Server Error' });
};

const registerProcessErrorHandlers = (): void => {
  process.on('uncaughtException', (error: Error) => {
    appLogger.error('Uncaught exception detected', {
      error: serializeError(error),
    });
  });

  process.on('unhandledRejection', (reason: unknown) => {
    appLogger.error('Unhandled rejection detected', {
      error: serializeError(reason),
    });
  });
};

export { appLogger, requestLogger, errorHandler, registerProcessErrorHandlers };
