import type { Request, Response } from 'express';

import { getBodyString, getParam, getQueryString } from '../../common/request.utils.js';
import * as commentsService from './comment.service.js';
import * as usersService from '../users/user.service.js';
import * as postsService from '../posts/post.service.js';
import User from '../users/user.model.js';

const getAll = async (_req: Request, res: Response): Promise<void> => {
  const comments = await commentsService.getAll();
  res.json(comments);
};

const getById = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const comment = await commentsService.getById(id);
  if (!comment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  res.json(comment);
};

const getUserByCommentId = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const comment = await commentsService.getById(id);
  if (!comment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  const userId = comment.userId;
  if (!userId) {
    res.status(404).json({ message: 'User not found for this comment' });
    return;
  }

  const user = await usersService.getById(userId);
  if (!user) {
    res.status(404).json({ message: 'User not found for this comment' });
    return;
  }

  res.json(User.toResponse(user));
};

const getPostByCommentId = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const comment = await commentsService.getById(id);
  if (!comment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  const postId = comment.postId;
  if (!postId) {
    res.status(404).json({ message: 'Post not found for this comment' });
    return;
  }

  const post = await postsService.getById(postId);
  if (!post) {
    res.status(404).json({ message: 'Post not found for this comment' });
    return;
  }

  res.json(post);
};

const create = async (req: Request, res: Response): Promise<void> => {
  const userId = getBodyString(req, 'userId') ?? getQueryString(req, 'userId');
  const postId = getBodyString(req, 'postId') ?? getQueryString(req, 'postId');

  if (!userId || !postId) {
    res.status(400).json({ message: 'userId and postId are required' });
    return;
  }

  const user = await usersService.getById(userId);
  const post = await postsService.getById(postId);
  if (!user || !post) {
    res.status(400).json({ message: 'userId or postId is invalid' });
    return;
  }

  const payload = req.body as Record<string, unknown>;
  const createdComment = await commentsService.create({ ...payload, userId, postId });
  res.status(201).json(createdComment);
};

const update = async (req: Request, res: Response): Promise<void> => {
  const payload = req.body as Record<string, unknown>;
  const payloadUserId = getBodyString(req, 'userId');
  const payloadPostId = getBodyString(req, 'postId');

  if (payloadUserId && !(await usersService.getById(payloadUserId))) {
    res.status(400).json({ message: 'userId is invalid' });
    return;
  }

  if (payloadPostId && !(await postsService.getById(payloadPostId))) {
    res.status(400).json({ message: 'postId is invalid' });
    return;
  }

  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const updatedComment = await commentsService.update(id, payload);
  if (!updatedComment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  res.json(updatedComment);
};

const remove = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid comment id' });
    return;
  }

  const deletedComment = await commentsService.remove(id);
  if (!deletedComment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  res.status(204).send();
};

export { getAll, getById, getUserByCommentId, getPostByCommentId, create, update, remove };
