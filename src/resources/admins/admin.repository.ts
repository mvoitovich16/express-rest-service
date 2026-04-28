import prisma from '../../common/prisma.js';
import { hashPassword } from '../../common/auth.js';
import type { AdminEntity } from '../../types.js';

import Admin from './admin.model.js';

const getByLogin = async (login: string): Promise<AdminEntity | null> =>
  prisma.admin.findUnique({
    where: { login },
  });

const getByIdAndLogin = async (id: string, login: string): Promise<AdminEntity | null> =>
  prisma.admin.findFirst({
    where: { id, login },
  });

const ensureDefaultAdmin = async (): Promise<AdminEntity> => {
  const existingAdmin = await getByLogin('admin');
  if (existingAdmin) {
    return existingAdmin;
  }

  const defaultAdmin = new Admin({
    name: 'Administrator',
    login: 'admin',
    password: 'admin',
  });

  const { hash } = await hashPassword(defaultAdmin.password);

  return prisma.admin.create({
    data: {
      id: defaultAdmin.id,
      name: defaultAdmin.name,
      login: defaultAdmin.login,
      password: hash,
    },
  });
};

export { getByLogin, getByIdAndLogin, ensureDefaultAdmin };
