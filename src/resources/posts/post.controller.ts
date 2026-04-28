import type { Request, Response } from 'express';

import { getBodyString, getParam, getQueryString } from '../../common/request.utils.js';
import * as postsService from './post.service.js';
import * as usersService from '../users/user.service.js';
import * as commentsService from '../comments/comment.service.js';
import User from '../users/user.model.js';

const getAll = async (_req: Request, res: Response): Promise<void> => {
  const posts = await postsService.getAll();
  res.json(posts);
};

const getById = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid post id' });
    return;
  }

  const post = await postsService.getById(id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  res.json(post);
};

const getUserByPostId = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid post id' });
    return;
  }

  const post = await postsService.getById(id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  const userId = post.userId;
  if (!userId) {
    res.status(404).json({ message: 'User not found for this post' });
    return;
  }

  const user = await usersService.getById(userId);
  if (!user) {
    res.status(404).json({ message: 'User not found for this post' });
    return;
  }

  res.json(User.toResponse(user));
};

const getCommentsByPostId = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid post id' });
    return;
  }

  const post = await postsService.getById(id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  const comments = await commentsService.getByPostId(id);
  res.json(comments);
};

const create = async (req: Request, res: Response): Promise<void> => {
  const userId = getBodyString(req, 'userId') ?? getQueryString(req, 'userId');

  if (!userId) {
    res.status(400).json({ message: 'userId is required' });
    return;
  }

  const user = await usersService.getById(userId);
  if (!user) {
    res.status(400).json({ message: 'userId is invalid' });
    return;
  }

  const payload = req.body as Record<string, unknown>;
  const createdPost = await postsService.create({ ...payload, userId });
  res.status(201).json(createdPost);
};

const update = async (req: Request, res: Response): Promise<void> => {
  const payload = req.body as Record<string, unknown>;
  const payloadUserId = getBodyString(req, 'userId');

  if (payloadUserId) {
    const user = await usersService.getById(payloadUserId);
    if (!user) {
      res.status(400).json({ message: 'userId is invalid' });
      return;
    }
  }

  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid post id' });
    return;
  }

  const updatedPost = await postsService.update(id, payload);
  if (!updatedPost) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  res.json(updatedPost);
};

const remove = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid post id' });
    return;
  }

  const deletedPost = await postsService.remove(id);
  if (!deletedPost) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  res.status(204).send();
};

export { getAll, getById, getUserByPostId, getCommentsByPostId, create, update, remove };
