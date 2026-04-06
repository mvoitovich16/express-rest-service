import User from './user.model.js';
import * as usersService from './user.service.js';
import * as postsService from '../posts/post.service.js';
import * as commentsService from '../comments/comment.service.js';

const getAll = (req, res) => {
  const users = usersService.getAll();
  res.json(users.map(User.toResponse));
};

const getById = (req, res) => {
  const user = usersService.getById(req.params.id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  res.json(User.toResponse(user));
};

const getPostsByUserId = (req, res) => {
  const user = usersService.getById(req.params.id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  const posts = postsService.getByUserId(req.params.id);
  res.json(posts);
};

const getCommentsByUserId = (req, res) => {
  const user = usersService.getById(req.params.id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  const comments = commentsService.getByUserId(req.params.id);
  res.json(comments);
};

const create = (req, res) => {
  const createdUser = usersService.create(req.body);
  res.status(201).json(User.toResponse(createdUser));
};

const update = (req, res) => {
  const updatedUser = usersService.update(req.params.id, req.body);
  if (!updatedUser) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  res.json(User.toResponse(updatedUser));
};

const remove = (req, res) => {
  const deletedUser = usersService.remove(req.params.id);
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
