import * as dotenv from 'dotenv';

dotenv.config();

const NODE_ENV: string = process.env['NODE_ENV'] ?? 'development';
const PORT: number = Number(process.env['PORT']) || 4000;
const JWT_SECRET_KEY: string = process.env['JWT_SECRET_KEY'] ?? 'secret-key';
const MONGO_CONNECTION_STRING: string =
  process.env['MONGO_CONNECTION_STRING'] ?? 'your-mongo-db-connection-string';
const POSTGRES_HOST: string = process.env['POSTGRES_HOST'] ?? 'localhost';
const POSTGRES_PORT: number = Number(process.env['POSTGRES_PORT']) || 5432;
const POSTGRES_DB: string = process.env['POSTGRES_DB'] ?? 'blog_db';
const POSTGRES_USER: string = process.env['POSTGRES_USER'] ?? 'postgres';
const POSTGRES_PASSWORD: string = process.env['POSTGRES_PASSWORD'] ?? 'postgres';
const PGADMIN_DEFAULT_EMAIL: string = process.env['PGADMIN_DEFAULT_EMAIL'] ?? 'admin@example.com';
const PGADMIN_DEFAULT_PASSWORD: string = process.env['PGADMIN_DEFAULT_PASSWORD'] ?? 'admin';

export {
  PORT,
  NODE_ENV,
  MONGO_CONNECTION_STRING,
  JWT_SECRET_KEY,
  POSTGRES_HOST,
  POSTGRES_PORT,
  POSTGRES_DB,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  PGADMIN_DEFAULT_EMAIL,
  PGADMIN_DEFAULT_PASSWORD,
};
