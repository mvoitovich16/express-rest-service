import app from './app.js';

import { PORT } from './common/config.js';
import { appLogger, registerProcessErrorHandlers } from './common/logger.js';
import { connectToDatabase, disconnectFromDatabase } from './common/prisma.js';
import { ensureDefaultAdmin } from './resources/admins/admin.service.js';

registerProcessErrorHandlers();

const getErrorPayload = (error: unknown): Record<string, string> => {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
    };
  }

  return {
    message: String(error),
  };
};

const shutdown = async (signal: string): Promise<void> => {
  appLogger.info(`Received ${signal}. Closing database connection.`);
  await disconnectFromDatabase();
  process.exit(0);
};

const handleShutdownSignal = (signal: string): void => {
  shutdown(signal).catch((error: unknown) => {
    appLogger.error('Failed to close application gracefully', {
      error: getErrorPayload(error),
    });
    process.exit(1);
  });
};

process.on('SIGINT', () => {
  handleShutdownSignal('SIGINT');
});

process.on('SIGTERM', () => {
  handleShutdownSignal('SIGTERM');
});

try {
  await connectToDatabase();
  await ensureDefaultAdmin();

  app.listen(PORT, () => {
    appLogger.info(`App is running on http://localhost:${PORT}`);
  });
} catch (error) {
  appLogger.error('Failed to start application', {
    error: getErrorPayload(error),
  });
  process.exit(1);
}
