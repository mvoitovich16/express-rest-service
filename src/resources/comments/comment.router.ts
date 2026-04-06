import { Router } from 'express';

import * as commentsController from './comment.controller.js';

const router = Router();

router.route('/').get(commentsController.getAll).post(commentsController.create);

router
  .route('/:id')
  .get(commentsController.getById)
  .put(commentsController.update)
  .delete(commentsController.remove);

router.route('/:id/user').get(commentsController.getUserByCommentId);

router.route('/:id/post').get(commentsController.getPostByCommentId);

export default router;
