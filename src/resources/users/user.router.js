import { Router } from 'express';

import * as usersController from './user.controller.js';

const router = Router();

router.route('/').get(usersController.getAll).post(usersController.create);

router.route('/:id').get(usersController.getById).put(usersController.update).delete(usersController.remove);

router.route('/:id/posts').get(usersController.getPostsByUserId);

router.route('/:id/comments').get(usersController.getCommentsByUserId);

export default router;
