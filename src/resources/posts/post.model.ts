import { v4 as uuidv4 } from 'uuid';

import type { PostEntity } from '../../types.js';

type PostInput = Partial<PostEntity>;

class Post implements PostEntity {
  id: string;
  title: string;
  text: string;
  createdAt: number;
  userId: string | null;

  constructor({ id = uuidv4(), title = 'Post title', text = 'Post content', createdAt = Date.now(), userId = null }: PostInput = {}) {
    this.id = id;
    this.title = title;
    this.text = text;
    this.createdAt = createdAt;
    this.userId = userId;
  }
}

export default Post;
