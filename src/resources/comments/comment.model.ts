import { v4 as uuidv4 } from 'uuid';

import type { CommentEntity } from '../../types.js';

type CommentInput = Partial<CommentEntity>;

class Comment implements CommentEntity {
  id: string;
  text: string;
  createdAt: number;
  userId: string | null;
  postId: string | null;

  constructor({ id = uuidv4(), text = 'Comment text', createdAt = Date.now(), userId = null, postId = null }: CommentInput = {}) {
    this.id = id;
    this.text = text;
    this.createdAt = createdAt;
    this.userId = userId;
    this.postId = postId;
  }
}

export default Comment;
