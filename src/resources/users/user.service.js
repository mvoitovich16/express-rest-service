import * as usersRepo from './user.memory.repository.js';
import * as postsRepo from '../posts/post.memory.repository.js';
import * as commentsRepo from '../comments/comment.memory.repository.js';

const getAll = () => usersRepo.getAll();

const getById = (id) => usersRepo.getById(id);

const create = (payload) => usersRepo.create(payload);

const update = (id, payload) => usersRepo.update(id, payload);

const remove = (id) => {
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
