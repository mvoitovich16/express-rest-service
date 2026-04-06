import { v4 as uuidv4 } from 'uuid';

class User {
  constructor({
    id = uuidv4(),
    email = 'user@example.com',
    name = 'USER',
    password = 'P@55w0rd',
    salt = 'salt',
  } = {}) {
    this.id = id;
    this.email = email;
    this.name = name;
    this.password = password;
    this.salt = salt;
  }

  static toResponse(user) {
    const { id, email, name } = user;
    return { id, email, name };
  }
}

export default User;
