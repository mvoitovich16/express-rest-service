import type { Prisma } from '@prisma/client';

import prisma from '../../common/prisma.js';
import type { CommentEntity } from '../../types.js';

import Comment from './comment.model.js';

const toCommentEntity = (comment: {
  id: string;
  text: string;
  createdAt: bigint;
  userId: string | null;
  postId: string | null;
}): CommentEntity => ({
  id: comment.id,
  text: comment.text,
  createdAt: Number(comment.createdAt),
  userId: comment.userId,
  postId: comment.postId,
});

const getAll = async (): Promise<CommentEntity[]> => {
  const comments = await prisma.comment.findMany({
    orderBy: { createdAt: 'asc' },
  });

  return comments.map(toCommentEntity);
};

const getById = async (id: string): Promise<CommentEntity | null> => {
  const comment = await prisma.comment.findUnique({
    where: { id },
  });

  return comment ? toCommentEntity(comment) : null;
};

const getByUserId = async (userId: string): Promise<CommentEntity[]> => {
  const comments = await prisma.comment.findMany({
    where: { userId },
    orderBy: { createdAt: 'asc' },
  });

  return comments.map(toCommentEntity);
};

const getByPostId = async (postId: string): Promise<CommentEntity[]> => {
  const comments = await prisma.comment.findMany({
    where: { postId },
    orderBy: { createdAt: 'asc' },
  });

  return comments.map(toCommentEntity);
};

const create = async (payload: Record<string, unknown>): Promise<CommentEntity> => {
  const newComment = new Comment(payload as Partial<CommentEntity>);

  const createdComment = await prisma.comment.create({
    data: {
      id: newComment.id,
      text: newComment.text,
      createdAt: BigInt(newComment.createdAt),
      userId: newComment.userId,
      postId: newComment.postId,
    },
  });

  return toCommentEntity(createdComment);
};

const update = async (id: string, payload: Record<string, unknown>): Promise<CommentEntity | null> => {
  const existingComment = await getById(id);
  if (!existingComment) {
    return null;
  }

  const textValue = payload['text'];
  const createdAtValue = payload['createdAt'];
  const userIdValue = payload['userId'];
  const postIdValue = payload['postId'];

  const data: Prisma.CommentUncheckedUpdateInput = {};

  if (typeof textValue === 'string') {
    data.text = textValue;
  }

  if (typeof createdAtValue === 'number') {
    data.createdAt = BigInt(createdAtValue);
  }

  if (typeof userIdValue === 'string' || userIdValue === null) {
    data.userId = userIdValue;
  }

  if (typeof postIdValue === 'string' || postIdValue === null) {
    data.postId = postIdValue;
  }

  const updatedComment = await prisma.comment.update({
    where: { id },
    data,
  });

  return toCommentEntity(updatedComment);
};

const remove = async (id: string): Promise<CommentEntity | null> => {
  const existingComment = await getById(id);
  if (!existingComment) {
    return null;
  }

  await prisma.comment.delete({
    where: { id },
  });

  return existingComment;
};

export { getAll, getById, getByUserId, getByPostId, create, update, remove };
