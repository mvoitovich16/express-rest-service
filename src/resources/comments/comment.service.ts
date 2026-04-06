import type { CommentEntity } from '../../types.js';

import * as commentsRepo from './comment.memory.repository.js';

const getAll = (): CommentEntity[] => commentsRepo.getAll();

const getById = (id: string): CommentEntity | null => commentsRepo.getById(id);

const getByUserId = (userId: string): CommentEntity[] => commentsRepo.getByUserId(userId);

const getByPostId = (postId: string): CommentEntity[] => commentsRepo.getByPostId(postId);

const create = (payload: Record<string, unknown>): CommentEntity => commentsRepo.create(payload);

const update = (id: string, payload: Record<string, unknown>): CommentEntity | null =>
  commentsRepo.update(id, payload);

const remove = (id: string): CommentEntity | null => commentsRepo.remove(id);

export { getAll, getById, getByUserId, getByPostId, create, update, remove };
