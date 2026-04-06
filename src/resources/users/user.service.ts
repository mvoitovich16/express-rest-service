import type { UserEntity } from '../../types.js';

import * as usersRepo from './user.memory.repository.js';
import * as postsRepo from '../posts/post.memory.repository.js';
import * as commentsRepo from '../comments/comment.memory.repository.js';

const getAll = (): UserEntity[] => usersRepo.getAll();

const getById = (id: string): UserEntity | null => usersRepo.getById(id);

const create = (payload: Record<string, unknown>): UserEntity => usersRepo.create(payload);

const update = (id: string, payload: Record<string, unknown>): UserEntity | null =>
  usersRepo.update(id, payload);

const remove = (id: string): UserEntity | null => {
  const deletedUser = usersRepo.remove(id);
  if (!deletedUser) return null;

  const userPosts = postsRepo.getByUserId(id);
  userPosts.forEach((post) => {
    commentsRepo.removeByPostId(post.id);
  });

  postsRepo.removeByUserId(id);
  commentsRepo.removeByUserId(id);
  return deletedUser;
};

export { getAll, getById, create, update, remove };
