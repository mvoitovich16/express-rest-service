import * as dotenv from 'dotenv';

import { PrismaClient } from '@prisma/client';

dotenv.config();

const prisma = new PrismaClient();

const connectToDatabase = async (): Promise<void> => {
  await prisma.$connect();
};

const disconnectFromDatabase = async (): Promise<void> => {
  await prisma.$disconnect();
};

export { prisma, connectToDatabase, disconnectFromDatabase };
export default prisma;
