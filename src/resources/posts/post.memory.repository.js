import Post from './post.model.js';

const posts = [];

const getAll = () => posts;

const getById = (id) => posts.find((post) => post.id === id);

const getByUserId = (userId) => posts.filter((post) => post.userId === userId);

const create = (payload) => {
  const newPost = new Post(payload);
  posts.push(newPost);
  return newPost;
};

const update = (id, payload) => {
  const postIndex = posts.findIndex((post) => post.id === id);
  if (postIndex === -1) return null;

  posts[postIndex] = { ...posts[postIndex], ...payload, id };
  return posts[postIndex];
};

const remove = (id) => {
  const postIndex = posts.findIndex((post) => post.id === id);
  if (postIndex === -1) return null;

  const [deletedPost] = posts.splice(postIndex, 1);
  return deletedPost;
};

const removeByUserId = (userId) => {
  const deletedPosts = posts.filter((post) => post.userId === userId);
  if (!deletedPosts.length) return [];

  const remainingPosts = posts.filter((post) => post.userId !== userId);
  posts.length = 0;
  posts.push(...remainingPosts);
  return deletedPosts;
};

export { getAll, getById, getByUserId, create, update, remove, removeByUserId };
