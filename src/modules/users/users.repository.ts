import { prisma } from '../../db/prisma';

type CreateUserData = {
  userName: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export const usersRepository = {
  create(data: CreateUserData) {
    return prisma.user.create({ data });
  },

  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  findProfileById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        userName: true,
        firstName: true,
        lastName: true,
        email: true,
        createdAt: true,
      },
    });
  },

  updateLoggedIn(id: string) {
    return prisma.user.update({
      where: { id },
      data: { loggedIn: new Date() },
    });
  },
};
