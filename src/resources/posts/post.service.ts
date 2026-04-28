import type { PostEntity } from '../../types.js';

import * as postsRepo from './post.repository.js';

const getAll = async (): Promise<PostEntity[]> => postsRepo.getAll();

const getById = async (id: string): Promise<PostEntity | null> => postsRepo.getById(id);

const getByUserId = async (userId: string): Promise<PostEntity[]> => postsRepo.getByUserId(userId);

const create = async (payload: Record<string, unknown>): Promise<PostEntity> => postsRepo.create(payload);

const update = async (id: string, payload: Record<string, unknown>): Promise<PostEntity | null> =>
  postsRepo.update(id, payload);

const remove = async (id: string): Promise<PostEntity | null> => postsRepo.remove(id);

export { getAll, getById, getByUserId, create, update, remove };
