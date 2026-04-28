import app from './app.js';

import { PORT } from './common/config.js';
import { appLogger, registerProcessErrorHandlers } from './common/logger.js';

registerProcessErrorHandlers();

app.listen(PORT, () => {
  appLogger.info(`App is running on http://localhost:${PORT}`);
});
