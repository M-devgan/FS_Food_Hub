import { prisma } from "../prismaClient.js";

export const getOrCreateUser = async (clerkId: string) => {
  return prisma.user.upsert({
    where: {
      clerkId: clerkId,
    },
    update: {},
    create: {
      clerkId: clerkId,
    },
  });
};