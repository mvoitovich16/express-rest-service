import prisma from '../../common/prisma.js';
import { hashPassword } from '../../common/auth.js';
import type { UserEntity } from '../../types.js';

import User from './user.model.js';

const getAll = async (): Promise<UserEntity[]> =>
  prisma.user.findMany({
    orderBy: { id: 'asc' },
  });

const getById = async (id: string): Promise<UserEntity | null> =>
  prisma.user.findUnique({
    where: { id },
  });

const create = async (payload: Record<string, unknown>): Promise<UserEntity> => {
  const newUser = new User(payload as Partial<UserEntity>);
  const { hash, salt } = await hashPassword(newUser.password);

  return prisma.user.create({
    data: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      password: hash,
      salt,
    },
  });
};

const update = async (id: string, payload: Record<string, unknown>): Promise<UserEntity | null> => {
  const existingUser = await getById(id);
  if (!existingUser) {
    return null;
  }

  const emailValue = payload['email'];
  const nameValue = payload['name'];
  const passwordValue = payload['password'];

  let password = existingUser.password;
  let salt = existingUser.salt;

  if (typeof passwordValue === 'string') {
    const passwordResult = await hashPassword(passwordValue);
    password = passwordResult.hash;
    salt = passwordResult.salt;
  }

  return prisma.user.update({
    where: { id },
    data: {
      email: typeof emailValue === 'string' ? emailValue : existingUser.email,
      name: typeof nameValue === 'string' ? nameValue : existingUser.name,
      password,
      salt,
    },
  });
};

const remove = async (id: string): Promise<UserEntity | null> => {
  const existingUser = await getById(id);
  if (!existingUser) {
    return null;
  }

  await prisma.user.delete({
    where: { id },
  });

  return existingUser;
};

export { getAll, getById, create, update, remove };
