import Comment from './comment.model.js';

const comments = [];

const getAll = () => comments;

const getById = (id) => comments.find((comment) => comment.id === id);

const getByUserId = (userId) => comments.filter((comment) => comment.userId === userId);

const getByPostId = (postId) => comments.filter((comment) => comment.postId === postId);

const create = (payload) => {
  const newComment = new Comment(payload);
  comments.push(newComment);
  return newComment;
};

const update = (id, payload) => {
  const commentIndex = comments.findIndex((comment) => comment.id === id);
  if (commentIndex === -1) return null;

  comments[commentIndex] = { ...comments[commentIndex], ...payload, id };
  return comments[commentIndex];
};

const remove = (id) => {
  const commentIndex = comments.findIndex((comment) => comment.id === id);
  if (commentIndex === -1) return null;

  const [deletedComment] = comments.splice(commentIndex, 1);
  return deletedComment;
};

const removeByUserId = (userId) => {
  const remainingComments = comments.filter((comment) => comment.userId !== userId);
  comments.length = 0;
  comments.push(...remainingComments);
};

const removeByPostId = (postId) => {
  const remainingComments = comments.filter((comment) => comment.postId !== postId);
  comments.length = 0;
  comments.push(...remainingComments);
};

export { getAll, getById, getByUserId, getByPostId, create, update, remove, removeByUserId, removeByPostId };
