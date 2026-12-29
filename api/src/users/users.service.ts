import { Inject, Injectable } from '@nestjs/common';
import { type Database, DATABASE } from '../database/database.provider.js';
import { users } from '../database/schema/users.js';
import { eq } from 'drizzle-orm';

@Injectable()
export class UsersService {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  async findByEmail(email: string) {
    const normalizedEmail = email.trim().toLowerCase();

    const [user] = await this.db
      .select()
      .from(users)
      // WHERE email = $1
      .where(eq(users.email, normalizedEmail))
      .limit(1);

    return user ?? null;
  }
}
