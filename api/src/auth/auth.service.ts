import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as argon2 from 'argon2';
import { UsersService } from '../users/users.service.js';
import { Errors } from '../constants/errors.js';
import { SessionsService } from '../sessions/sessions.service.js';

const FALLBACK_PASSWORD_HASH =
  '$argon2id$v=19$m=19456,t=2,p=1$/7ddH3pZkhLTl3ePxI+GXQ$dc69oGW8mXhllKcVMPUoczLZ42f8e81wEsSG/+Cizz4';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly sessionsService: SessionsService,
  ) {}

  async hashPassword(password: string): Promise<string> {
    return argon2.hash(password, {
      type: argon2.argon2id,
      memoryCost: 19 * 1024,
      timeCost: 2,
      parallelism: 1,
    });
  }

  async verifyPassword(
    passwordHash: string,
    password: string,
  ): Promise<boolean> {
    return argon2.verify(passwordHash, password);
  }

  async validateCredentials(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    const isPasswordValid = await this.verifyPassword(
      // Run Argon2 even when the email does not exist
      // reducing differences in login response times
      user?.passwordHash ?? FALLBACK_PASSWORD_HASH,
      password,
    );

    if (!user || !isPasswordValid) {
      throw new UnauthorizedException(Errors.INVALID_CREDENTIALS);
    }

    return {
      id: user.id,
      email: user.email,
    };
  }

  async login(email: string, password: string, hostname: string) {
    const user = await this.validateCredentials(email, password);

    // Only create the session after the credentials have been validated
    const session = await this.sessionsService.create(user.id, hostname);

    return {
      user,
      session,
    };
  }
}
