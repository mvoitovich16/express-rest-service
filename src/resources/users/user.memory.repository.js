import User from './user.model.js';

const users = [];

const getAll = () => users;

const getById = (id) => users.find((user) => user.id === id);

const create = (payload) => {
  const newUser = new User(payload);
  users.push(newUser);
  return newUser;
};

const update = (id, payload) => {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) return null;

  users[userIndex] = { ...users[userIndex], ...payload, id };
  return users[userIndex];
};

const remove = (id) => {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) return null;

  const [deletedUser] = users.splice(userIndex, 1);
  return deletedUser;
};

export { getAll, getById, create, update, remove };
