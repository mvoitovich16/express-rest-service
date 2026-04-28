import type { AdminEntity } from '../../types.js';

import * as adminsRepo from './admin.repository.js';

const getByLogin = async (login: string): Promise<AdminEntity | null> => adminsRepo.getByLogin(login);

const getByIdAndLogin = async (id: string, login: string): Promise<AdminEntity | null> =>
  adminsRepo.getByIdAndLogin(id, login);

const ensureDefaultAdmin = async (): Promise<AdminEntity> => adminsRepo.ensureDefaultAdmin();

export { getByLogin, getByIdAndLogin, ensureDefaultAdmin };
