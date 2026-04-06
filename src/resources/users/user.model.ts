import { v4 as uuidv4 } from 'uuid';

import type { UserEntity, UserResponse } from '../../types.js';

type UserInput = Partial<UserEntity>;

class User implements UserEntity {
  id: string;
  email: string;
  name: string;
  password: string;
  salt: string;

  constructor({ id = uuidv4(), email = 'user@example.com', name = 'USER', password = 'P@55w0rd', salt = 'salt' }: UserInput = {}) {
    this.id = id;
    this.email = email;
    this.name = name;
    this.password = password;
    this.salt = salt;
  }

  static toResponse(user: UserEntity): UserResponse {
    const { id, email, name } = user;
    return { id, email, name };
  }
}

export default User;
