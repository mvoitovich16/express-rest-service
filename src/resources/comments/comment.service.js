import * as commentsRepo from './comment.memory.repository.js';

const getAll = () => commentsRepo.getAll();

const getById = (id) => commentsRepo.getById(id);

const getByUserId = (userId) => commentsRepo.getByUserId(userId);

const getByPostId = (postId) => commentsRepo.getByPostId(postId);

const create = (payload) => commentsRepo.create(payload);

const update = (id, payload) => commentsRepo.update(id, payload);

const remove = (id) => commentsRepo.remove(id);

export { getAll, getById, getByUserId, getByPostId, create, update, remove };
