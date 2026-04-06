import type { PostEntity } from '../../types.js';

import Post from './post.model.js';

const posts: PostEntity[] = [];

const getAll = (): PostEntity[] => posts;

const getById = (id: string): PostEntity | null => posts.find((post) => post.id === id) ?? null;

const getByUserId = (userId: string): PostEntity[] => posts.filter((post) => post.userId === userId);

const create = (payload: Record<string, unknown>): PostEntity => {
  const newPost = new Post(payload);
  posts.push(newPost);
  return newPost;
};

const update = (id: string, payload: Record<string, unknown>): PostEntity | null => {
  const postIndex = posts.findIndex((post) => post.id === id);
  if (postIndex === -1) return null;

  const currentPost = posts[postIndex];
  if (!currentPost) return null;

  const titleValue = payload['title'];
  const textValue = payload['text'];
  const createdAtValue = payload['createdAt'];
  const userIdValue = payload['userId'];

  const title = typeof titleValue === 'string' ? titleValue : undefined;
  const text = typeof textValue === 'string' ? textValue : undefined;
  const createdAt = typeof createdAtValue === 'number' ? createdAtValue : undefined;
  const userId = typeof userIdValue === 'string' || userIdValue === null ? userIdValue : undefined;

  posts[postIndex] = {
    id,
    title: title ?? currentPost.title,
    text: text ?? currentPost.text,
    createdAt: createdAt ?? currentPost.createdAt,
    userId: userId ?? currentPost.userId,
  };
  return posts[postIndex];
};

const remove = (id: string): PostEntity | null => {
  const postIndex = posts.findIndex((post) => post.id === id);
  if (postIndex === -1) return null;

  const [deletedPost] = posts.splice(postIndex, 1);
  return deletedPost ?? null;
};

const removeByUserId = (userId: string): PostEntity[] => {
  const deletedPosts = posts.filter((post) => post.userId === userId);
  if (!deletedPosts.length) return [];

  const remainingPosts = posts.filter((post) => post.userId !== userId);
  posts.length = 0;
  posts.push(...remainingPosts);
  return deletedPosts;
};

export { getAll, getById, getByUserId, create, update, remove, removeByUserId };
