import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { env } from '../../config/env';
import { ApiError } from '../../shared/errors/ApiError';
import { usersRepository } from '../users/users.repository';
import { LoginInput } from './auth.validation';

export const authService = {
  async login(input: LoginInput) {
    const user = await usersRepository.findByEmail(input.email);

    if (!user) {
      throw new ApiError(401, 'errors.invalidCredentials');
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.password);

    if (!isPasswordValid) {
      throw new ApiError(401, 'errors.invalidCredentials');
    }

    const token = jwt.sign(
      { userId: user.id },
      env.jwtSecret,
      { expiresIn: '1d' },
    );

    await usersRepository.updateLoggedIn(user.id);

    return {
      token,
      user: {
        id: user.id,
        userName: user.userName,
        email: user.email,
      },
    };
  },
};
