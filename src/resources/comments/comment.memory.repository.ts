import type { CommentEntity } from '../../types.js';

import Comment from './comment.model.js';

const comments: CommentEntity[] = [];

const getAll = (): CommentEntity[] => comments;

const getById = (id: string): CommentEntity | null =>
  comments.find((comment) => comment.id === id) ?? null;

const getByUserId = (userId: string): CommentEntity[] =>
  comments.filter((comment) => comment.userId === userId);

const getByPostId = (postId: string): CommentEntity[] =>
  comments.filter((comment) => comment.postId === postId);

const create = (payload: Record<string, unknown>): CommentEntity => {
  const newComment = new Comment(payload);
  comments.push(newComment);
  return newComment;
};

const update = (id: string, payload: Record<string, unknown>): CommentEntity | null => {
  const commentIndex = comments.findIndex((comment) => comment.id === id);
  if (commentIndex === -1) return null;

  const currentComment = comments[commentIndex];
  if (!currentComment) return null;

  const textValue = payload['text'];
  const createdAtValue = payload['createdAt'];
  const userIdValue = payload['userId'];
  const postIdValue = payload['postId'];

  const text = typeof textValue === 'string' ? textValue : undefined;
  const createdAt = typeof createdAtValue === 'number' ? createdAtValue : undefined;
  const userId = typeof userIdValue === 'string' || userIdValue === null ? userIdValue : undefined;
  const postId = typeof postIdValue === 'string' || postIdValue === null ? postIdValue : undefined;

  comments[commentIndex] = {
    id,
    text: text ?? currentComment.text,
    createdAt: createdAt ?? currentComment.createdAt,
    userId: userId ?? currentComment.userId,
    postId: postId ?? currentComment.postId,
  };
  return comments[commentIndex];
};

const remove = (id: string): CommentEntity | null => {
  const commentIndex = comments.findIndex((comment) => comment.id === id);
  if (commentIndex === -1) return null;

  const [deletedComment] = comments.splice(commentIndex, 1);
  return deletedComment ?? null;
};

const removeByUserId = (userId: string): void => {
  const remainingComments = comments.filter((comment) => comment.userId !== userId);
  comments.length = 0;
  comments.push(...remainingComments);
};

const removeByPostId = (postId: string): void => {
  const remainingComments = comments.filter((comment) => comment.postId !== postId);
  comments.length = 0;
  comments.push(...remainingComments);
};

export {
  getAll,
  getById,
  getByUserId,
  getByPostId,
  create,
  update,
  remove,
  removeByUserId,
  removeByPostId,
};
