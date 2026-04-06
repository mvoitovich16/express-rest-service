import { Router } from 'express';

import * as postsController from './post.controller.js';

const router = Router();

router.route('/').get(postsController.getAll).post(postsController.create);

router.route('/:id').get(postsController.getById).put(postsController.update).delete(postsController.remove);

router.route('/:id/user').get(postsController.getUserByPostId);

router.route('/:id/comments').get(postsController.getCommentsByPostId);

export default router;
