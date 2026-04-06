import * as commentsService from './comment.service.js';
import * as usersService from '../users/user.service.js';
import * as postsService from '../posts/post.service.js';
import User from '../users/user.model.js';

const getAll = (req, res) => {
  const comments = commentsService.getAll();
  res.json(comments);
};

const getById = (req, res) => {
  const comment = commentsService.getById(req.params.id);
  if (!comment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  res.json(comment);
};

const getUserByCommentId = (req, res) => {
  const comment = commentsService.getById(req.params.id);
  if (!comment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  const user = usersService.getById(comment.userId);
  if (!user) {
    res.status(404).json({ message: 'User not found for this comment' });
    return;
  }

  res.json(User.toResponse(user));
};

const getPostByCommentId = (req, res) => {
  const comment = commentsService.getById(req.params.id);
  if (!comment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  const post = postsService.getById(comment.postId);
  if (!post) {
    res.status(404).json({ message: 'Post not found for this comment' });
    return;
  }

  res.json(post);
};

const create = (req, res) => {
  const userId = req.body.userId || req.query.userId;
  const postId = req.body.postId || req.query.postId;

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

  const createdComment = commentsService.create({ ...req.body, userId, postId });
  res.status(201).json(createdComment);
};

const update = (req, res) => {
  if (req.body.userId && !usersService.getById(req.body.userId)) {
    res.status(400).json({ message: 'userId is invalid' });
    return;
  }

  if (req.body.postId && !postsService.getById(req.body.postId)) {
    res.status(400).json({ message: 'postId is invalid' });
    return;
  }

  const updatedComment = commentsService.update(req.params.id, req.body);
  if (!updatedComment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  res.json(updatedComment);
};

const remove = (req, res) => {
  const deletedComment = commentsService.remove(req.params.id);
  if (!deletedComment) {
    res.status(404).json({ message: 'Comment not found' });
    return;
  }

  res.status(204).send();
};

export { getAll, getById, getUserByCommentId, getPostByCommentId, create, update, remove };
