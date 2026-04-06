import type { UserEntity } from '../../types.js';

import User from './user.model.js';

const users: UserEntity[] = [];

const getAll = (): UserEntity[] => users;

const getById = (id: string): UserEntity | null => users.find((user) => user.id === id) ?? null;

const create = (payload: Record<string, unknown>): UserEntity => {
  const newUser = new User(payload);
  users.push(newUser);
  return newUser;
};

const update = (id: string, payload: Record<string, unknown>): UserEntity | null => {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) return null;

  const currentUser = users[userIndex];
  if (!currentUser) return null;

  const emailValue = payload['email'];
  const nameValue = payload['name'];
  const passwordValue = payload['password'];
  const saltValue = payload['salt'];

  const email = typeof emailValue === 'string' ? emailValue : undefined;
  const name = typeof nameValue === 'string' ? nameValue : undefined;
  const password = typeof passwordValue === 'string' ? passwordValue : undefined;
  const salt = typeof saltValue === 'string' ? saltValue : undefined;

  users[userIndex] = {
    id,
    email: email ?? currentUser.email,
    name: name ?? currentUser.name,
    password: password ?? currentUser.password,
    salt: salt ?? currentUser.salt,
  };
  return users[userIndex];
};

const remove = (id: string): UserEntity | null => {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) return null;

  const [deletedUser] = users.splice(userIndex, 1);
  return deletedUser ?? null;
};

export { getAll, getById, create, update, remove };
