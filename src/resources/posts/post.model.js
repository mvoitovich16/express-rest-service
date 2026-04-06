import { v4 as uuidv4 } from 'uuid';

class Post {
  constructor({
    id = uuidv4(),
    title = 'Post title',
    text = 'Post content',
    createdAt = Date.now(),
    userId = null,
  } = {}) {
    this.id = id;
    this.title = title;
    this.text = text;
    this.createdAt = createdAt;
    this.userId = userId;
  }
}

export default Post;
