import express, { type NextFunction, type Request, type Response } from 'express';

import { errorHandler, requestLogger } from './common/logger.js';
import userRouter from './resources/users/user.router.js';
import postRouter from './resources/posts/post.router.js';
import commentRouter from './resources/comments/comment.router.js';

const app = express();

app.use(express.json());
app.use(requestLogger);

app.use('/', (req: Request, res: Response, next: NextFunction) => {
  if (req.originalUrl === '/') {
    res.send('Service is running!');
    return;
  }
  next();
});

app.use('/users', userRouter);
app.use('/posts', postRouter);
app.use('/comments', commentRouter);
app.use(errorHandler);

export default app;
