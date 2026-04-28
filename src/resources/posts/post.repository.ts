import type { Prisma } from '@prisma/client';

import prisma from '../../common/prisma.js';
import type { PostEntity } from '../../types.js';

import Post from './post.model.js';

const toPostEntity = (post: {
  id: string;
  title: string;
  text: string;
  createdAt: bigint;
  userId: string | null;
}): PostEntity => ({
  id: post.id,
  title: post.title,
  text: post.text,
  createdAt: Number(post.createdAt),
  userId: post.userId,
});

const getAll = async (): Promise<PostEntity[]> => {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'asc' },
  });

  return posts.map(toPostEntity);
};

const getById = async (id: string): Promise<PostEntity | null> => {
  const post = await prisma.post.findUnique({
    where: { id },
  });

  return post ? toPostEntity(post) : null;
};

const getByUserId = async (userId: string): Promise<PostEntity[]> => {
  const posts = await prisma.post.findMany({
    where: { userId },
    orderBy: { createdAt: 'asc' },
  });

  return posts.map(toPostEntity);
};

const create = async (payload: Record<string, unknown>): Promise<PostEntity> => {
  const newPost = new Post(payload as Partial<PostEntity>);

  const createdPost = await prisma.post.create({
    data: {
      id: newPost.id,
      title: newPost.title,
      text: newPost.text,
      createdAt: BigInt(newPost.createdAt),
      userId: newPost.userId,
    },
  });

  return toPostEntity(createdPost);
};

const update = async (id: string, payload: Record<string, unknown>): Promise<PostEntity | null> => {
  const existingPost = await getById(id);
  if (!existingPost) {
    return null;
  }

  const titleValue = payload['title'];
  const textValue = payload['text'];
  const createdAtValue = payload['createdAt'];
  const userIdValue = payload['userId'];

  const data: Prisma.PostUncheckedUpdateInput = {};

  if (typeof titleValue === 'string') {
    data.title = titleValue;
  }

  if (typeof textValue === 'string') {
    data.text = textValue;
  }

  if (typeof createdAtValue === 'number') {
    data.createdAt = BigInt(createdAtValue);
  }

  if (typeof userIdValue === 'string' || userIdValue === null) {
    data.userId = userIdValue;
  }

  const updatedPost = await prisma.post.update({
    where: { id },
    data,
  });

  return toPostEntity(updatedPost);
};

const remove = async (id: string): Promise<PostEntity | null> => {
  const existingPost = await getById(id);
  if (!existingPost) {
    return null;
  }

  await prisma.post.delete({
    where: { id },
  });

  return existingPost;
};

export { getAll, getById, getByUserId, create, update, remove };
