import type { Request, Response } from 'express';

import { getParam } from '../../common/request.utils.js';
import User from './user.model.js';
import * as usersService from './user.service.js';
import * as postsService from '../posts/post.service.js';
import * as commentsService from '../comments/comment.service.js';

const getAll = async (_req: Request, res: Response): Promise<void> => {
  const users = await usersService.getAll();
  res.json(users.map(User.toResponse));
};

const getById = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid user id' });
    return;
  }

  const user = await usersService.getById(id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  res.json(User.toResponse(user));
};

const getPostsByUserId = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid user id' });
    return;
  }

  const user = await usersService.getById(id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  const posts = await postsService.getByUserId(id);
  res.json(posts);
};

const getCommentsByUserId = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid user id' });
    return;
  }

  const user = await usersService.getById(id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  const comments = await commentsService.getByUserId(id);
  res.json(comments);
};

const create = async (req: Request, res: Response): Promise<void> => {
  const createdUser = await usersService.create(req.body as Record<string, unknown>);
  res.status(201).json(User.toResponse(createdUser));
};

const update = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid user id' });
    return;
  }

  const updatedUser = await usersService.update(id, req.body as Record<string, unknown>);
  if (!updatedUser) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  res.json(User.toResponse(updatedUser));
};

const remove = async (req: Request, res: Response): Promise<void> => {
  const id = getParam(req, 'id');
  if (!id) {
    res.status(400).json({ message: 'Invalid user id' });
    return;
  }

  const deletedUser = await usersService.remove(id);
  if (!deletedUser) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  res.status(204).send();
};

export {
  getAll,
  getById,
  getPostsByUserId,
  getCommentsByUserId,
  create,
  update,
  remove,
};
