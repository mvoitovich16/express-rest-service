import * as postsService from './post.service.js';
import * as usersService from '../users/user.service.js';
import * as commentsService from '../comments/comment.service.js';
import User from '../users/user.model.js';

const getAll = (req, res) => {
  const posts = postsService.getAll();
  res.json(posts);
};

const getById = (req, res) => {
  const post = postsService.getById(req.params.id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  res.json(post);
};

const getUserByPostId = (req, res) => {
  const post = postsService.getById(req.params.id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  const user = usersService.getById(post.userId);
  if (!user) {
    res.status(404).json({ message: 'User not found for this post' });
    return;
  }

  res.json(User.toResponse(user));
};

const getCommentsByPostId = (req, res) => {
  const post = postsService.getById(req.params.id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  const comments = commentsService.getByPostId(req.params.id);
  res.json(comments);
};

const create = (req, res) => {
  const userId = req.body.userId || req.query.userId;
  if (!userId) {
    res.status(400).json({ message: 'userId is required' });
    return;
  }

  const user = usersService.getById(userId);
  if (!user) {
    res.status(400).json({ message: 'userId is invalid' });
    return;
  }

  const createdPost = postsService.create({ ...req.body, userId });
  res.status(201).json(createdPost);
};

const update = (req, res) => {
  if (req.body.userId) {
    const user = usersService.getById(req.body.userId);
    if (!user) {
      res.status(400).json({ message: 'userId is invalid' });
      return;
    }
  }

  const updatedPost = postsService.update(req.params.id, req.body);
  if (!updatedPost) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  res.json(updatedPost);
};

const remove = (req, res) => {
  const deletedPost = postsService.remove(req.params.id);
  if (!deletedPost) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }

  res.status(204).send();
};

export { getAll, getById, getUserByPostId, getCommentsByPostId, create, update, remove };
