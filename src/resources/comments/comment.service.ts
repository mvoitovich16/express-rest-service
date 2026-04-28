import type { CommentEntity } from '../../types.js';

import * as commentsRepo from './comment.repository.js';

const getAll = async (): Promise<CommentEntity[]> => commentsRepo.getAll();

const getById = async (id: string): Promise<CommentEntity | null> => commentsRepo.getById(id);

const getByUserId = async (userId: string): Promise<CommentEntity[]> => commentsRepo.getByUserId(userId);

const getByPostId = async (postId: string): Promise<CommentEntity[]> => commentsRepo.getByPostId(postId);

const create = async (payload: Record<string, unknown>): Promise<CommentEntity> =>
  commentsRepo.create(payload);

const update = async (id: string, payload: Record<string, unknown>): Promise<CommentEntity | null> =>
  commentsRepo.update(id, payload);

const remove = async (id: string): Promise<CommentEntity | null> => commentsRepo.remove(id);

export { getAll, getById, getByUserId, getByPostId, create, update, remove };
