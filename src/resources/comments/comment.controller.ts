import type { Request, Response } from 'express';

import { getBodyString, getParam, getQueryString } from '../../common/request.utils.js';
import * as commentsService from './comment.service.js';
import * as usersService from '../users/user.service.js';
import * as postsService from '../posts/post.service.js';
import User from '../users/user.model.js';

const getAll = (_req: Request, res: Response): void => {
  const comments = commentsService.getAll();
  res.json(comments);
};

const getById = (req: Request, res: Response): void => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const comment = commentsService.getById(id);
  if (!comment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  res.json(comment);
};

const getUserByCommentId = (req: Request, res: Response): void => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const comment = commentsService.getById(id);
  if (!comment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  const userId = comment.userId;
  if (!userId) {
    res.status(404).json({ message: 'User not found for this comment' });
    return;
  }

  const user = usersService.getById(userId);
  if (!user) {
    res.status(404).json({ message: 'User not found for this comment' });
    return;
  }

  res.json(User.toResponse(user));
};

const getPostByCommentId = (req: Request, res: Response): void => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const comment = commentsService.getById(id);
  if (!comment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  const postId = comment.postId;
  if (!postId) {
    res.status(404).json({ message: 'Post not found for this comment' });
    return;
  }

  const post = postsService.getById(postId);
  if (!post) {
    res.status(404).json({ message: 'Post not found for this comment' });
    return;
  }

  res.json(post);
};

const create = (req: Request, res: Response): void => {
  const userId = getBodyString(req, 'userId') ?? getQueryString(req, 'userId');
  const postId = getBodyString(req, 'postId') ?? getQueryString(req, 'postId');

  if (!userId || !postId) {
    res.status(400).json({ message: 'userId and postId are required' });
    return;
  }

  const user = usersService.getById(userId);
  const post = postsService.getById(postId);
  if (!user || !post) {
    res.status(400).json({ message: 'userId or postId is invalid' });
    return;
  }

  const payload = req.body as Record<string, unknown>;
  const createdComment = commentsService.create({ ...payload, userId, postId });
  res.status(201).json(createdComment);
};

const update = (req: Request, res: Response): void => {
  const payload = req.body as Record<string, unknown>;
  const payloadUserId = getBodyString(req, 'userId');
  const payloadPostId = getBodyString(req, 'postId');

  if (payloadUserId && !usersService.getById(payloadUserId)) {
    res.status(400).json({ message: 'userId is invalid' });
    return;
  }

  if (payloadPostId && !postsService.getById(payloadPostId)) {
    res.status(400).json({ message: 'postId is invalid' });
    return;
  }

  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const updatedComment = commentsService.update(id, payload);
  if (!updatedComment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  res.json(updatedComment);
};

const remove = (req: Request, res: Response): void => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const deletedComment = commentsService.remove(id);
  if (!deletedComment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  res.status(204).send();
};

export { getAll, getById, getUserByCommentId, getPostByCommentId, create, update, remove };
