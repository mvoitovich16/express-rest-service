export interface UserEntity {
  id: string;
  email: string;
  name: string;
  password: string;
  salt: string;
}

export interface AdminEntity {
  id: string;
  name: string;
  login: string;
  password: string;
}

export interface AuthTokenPayload {
  id: string;
  login: string;
}

export interface UserResponse {
  id: string;
  email: string;
  name: string;
}

export interface PostEntity {
  id: string;
  title: string;
  text: string;
  createdAt: number;
  userId: string | null;
}

export interface CommentEntity {
  id: string;
  text: string;
  createdAt: number;
  userId: string | null;
  postId: string | null;
}
