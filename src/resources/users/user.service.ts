import type { UserEntity } from '../../types.js';

import * as usersRepo from './user.repository.js';

const getAll = async (): Promise<UserEntity[]> => usersRepo.getAll();

const getById = async (id: string): Promise<UserEntity | null> => usersRepo.getById(id);

const create = async (payload: Record<string, unknown>): Promise<UserEntity> => usersRepo.create(payload);

const update = async (id: string, payload: Record<string, unknown>): Promise<UserEntity | null> =>
  usersRepo.update(id, payload);

const remove = async (id: string): Promise<UserEntity | null> => usersRepo.remove(id);

export { getAll, getById, create, update, remove };
