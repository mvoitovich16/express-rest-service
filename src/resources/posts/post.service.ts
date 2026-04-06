import type { PostEntity } from '../../types.js';

import * as postsRepo from './post.memory.repository.js';
import * as commentsRepo from '../comments/comment.memory.repository.js';

const getAll = (): PostEntity[] => postsRepo.getAll();

const getById = (id: string): PostEntity | null => postsRepo.getById(id);

const getByUserId = (userId: string): PostEntity[] => postsRepo.getByUserId(userId);

const create = (payload: Record<string, unknown>): PostEntity => postsRepo.create(payload);

const update = (id: string, payload: Record<string, unknown>): PostEntity | null =>
  postsRepo.update(id, payload);

const remove = (id: string): PostEntity | null => {
  const deletedPost = postsRepo.remove(id);
  if (!deletedPost) return null;

  commentsRepo.removeByPostId(id);
  return deletedPost;
};

export { getAll, getById, getByUserId, create, update, remove };
