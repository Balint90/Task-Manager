import bcrypt from 'bcrypt';

import { ApiError } from '../../shared/errors/ApiError';
import { isPrismaUniqueConstraintError } from '../../shared/errors/prisma';
import { RegisterUserInput } from './users.validation';
import { usersRepository } from './users.repository';

export const usersService = {
  async register(input: RegisterUserInput) {
    const hashedPassword = await bcrypt.hash(input.password, 10);

    try {
      const newUser = await usersRepository.create({
        ...input,
        password: hashedPassword,
      });

      return {
        id: newUser.id,
        userName: newUser.userName,
        email: newUser.email,
        createdAt: newUser.createdAt,
      };
    } catch (error) {
      if (isPrismaUniqueConstraintError(error)) {
        throw new ApiError(400, 'errors.duplicateUser');
      }

      throw error;
    }
  },

  async getProfile(userId: string) {
    const user = await usersRepository.findProfileById(userId);

    if (!user) {
      throw new ApiError(401, 'errors.invalidToken');
    }

    return user;
  },
};
