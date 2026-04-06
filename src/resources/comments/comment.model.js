import { v4 as uuidv4 } from 'uuid';

class Comment {
  constructor({
    id = uuidv4(),
    text = 'Comment text',
    createdAt = Date.now(),
    userId = null,
    postId = null,
  } = {}) {
    this.id = id;
    this.text = text;
    this.createdAt = createdAt;
    this.userId = userId;
    this.postId = postId;
  }
}

export default Comment;
