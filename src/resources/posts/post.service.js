import * as postsRepo from './post.memory.repository.js';
import * as commentsRepo from '../comments/comment.memory.repository.js';

const getAll = () => postsRepo.getAll();

const getById = (id) => postsRepo.getById(id);

const getByUserId = (userId) => postsRepo.getByUserId(userId);

const create = (payload) => postsRepo.create(payload);

const update = (id, payload) => postsRepo.update(id, payload);

const remove = (id) => {
  const deletedPost = postsRepo.remove(id);
  if (!deletedPost) return null;

  commentsRepo.removeByPostId(id);
  return deletedPost;
};

export { getAll, getById, getByUserId, create, update, remove };
