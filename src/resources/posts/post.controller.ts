import type { Request, Response } from 'express';

import { getBodyString, getParam, getQueryString } from '../../common/request.utils.js';
import * as postsService from './post.service.js';
import * as usersService from '../users/user.service.js';
import * as commentsService from '../comments/comment.service.js';
import User from '../users/user.model.js';

const getAll = (_req: Request, res: Response): void => {
  const posts = postsService.getAll();
  res.json(posts);
};

const getById = (req: Request, res: Response): void => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid post id' });
    return;
  }

  const post = postsService.getById(id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  res.json(post);
};

const getUserByPostId = (req: Request, res: Response): void => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid post id' });
    return;
  }

  const post = postsService.getById(id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  const userId = post.userId;
  if (!userId) {
    res.status(404).json({ message: 'User not found for this post' });
    return;
  }

  const user = usersService.getById(userId);
  if (!user) {
    res.status(404).json({ message: 'User not found for this post' });
    return;
  }

  res.json(User.toResponse(user));
};

const getCommentsByPostId = (req: Request, res: Response): void => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid post id' });
    return;
  }

  const post = postsService.getById(id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  const comments = commentsService.getByPostId(id);
  res.json(comments);
};

const create = (req: Request, res: Response): void => {
  const userId = getBodyString(req, 'userId') ?? getQueryString(req, 'userId');

  if (!userId) {
    res.status(400).json({ message: 'userId is required' });
    return;
  }

  const user = usersService.getById(userId);
  if (!user) {
    res.status(400).json({ message: 'userId is invalid' });
    return;
  }

  const payload = req.body as Record<string, unknown>;
  const createdPost = postsService.create({ ...payload, userId });
  res.status(201).json(createdPost);
};

const update = (req: Request, res: Response): void => {
  const payload = req.body as Record<string, unknown>;
  const payloadUserId = getBodyString(req, 'userId');

  if (payloadUserId) {
    const user = usersService.getById(payloadUserId);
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

  const updatedPost = postsService.update(id, payload);
  if (!updatedPost) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  res.json(updatedPost);
};

const remove = (req: Request, res: Response): void => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid post id' });
    return;
  }

  const deletedPost = postsService.remove(id);
  if (!deletedPost) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  res.status(204).send();
};

export { getAll, getById, getUserByPostId, getCommentsByPostId, create, update, remove };
