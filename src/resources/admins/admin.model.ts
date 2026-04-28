import { v4 as uuidv4 } from 'uuid';

import type { AdminEntity } from '../../types.js';

type AdminInput = Partial<AdminEntity>;

class Admin implements AdminEntity {
  id: string;
  name: string;
  login: string;
  password: string;

  constructor({ id = uuidv4(), name = 'Administrator', login = 'admin', password = 'admin' }: AdminInput = {}) {
    this.id = id;
    this.name = name;
    this.login = login;
    this.password = password;
  }
}

export default Admin;
