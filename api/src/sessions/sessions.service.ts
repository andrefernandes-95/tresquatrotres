import { Inject, Injectable } from '@nestjs/common';
import { type Database, DATABASE } from '../database/database.provider.js';
import { createHash, randomBytes } from 'node:crypto';
import { sessions } from '../database/schema/sessions.js';
import { and, eq, gt, isNull } from 'drizzle-orm';

const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000; // 30 Days

const SESSION_IDLE_TIMEOUT_MS = 7 * 24 * 60 * 60 * 1000; // 7 Days

@Injectable()
export class SessionsService {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  async create(userId: string, hostname: string) {
    const token = randomBytes(32).toString('base64url');

    const tokenHash = createHash('sha256').update(token).digest('hex');

    const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

    await this.db.insert(sessions).values({
      userId,
      hostname,
      tokenHash,
      expiresAt,
    });

    return { token, expiresAt };
  }

  async findValidSession(token: string, hostname: string) {
    const tokenHash = createHash('sha256').update(token).digest('hex');

    const now = new Date();
    const idleCutoff = new Date(now.getTime() - SESSION_IDLE_TIMEOUT_MS);

    const [session] = await this.db
      .update(sessions)
      // Update the last activity if the session has not expired, timed out or been revoked
      .set({ lastActivityAt: now })
      .where(
        and(
          eq(sessions.tokenHash, tokenHash),
          eq(sessions.hostname, hostname),
          isNull(sessions.revokedAt),
          // Check if session expires in the future
          gt(sessions.expiresAt, now),
          // Check if any activity occurred during the last 7 days
          gt(sessions.lastActivityAt, idleCutoff),
        ),
      )
      .returning({
        id: sessions.id,
        userId: sessions.userId,
        expiresAt: sessions.expiresAt,
      });

    return session ?? null;
  }

  async revoke(token: string, hostname: string) {
    const tokenHash = createHash('sha256').update(token).digest('hex');

    await this.db
      .update(sessions)
      .set({ revokedAt: new Date() })
      .where(
        and(
          eq(sessions.tokenHash, tokenHash),
          eq(sessions.hostname, hostname),
          isNull(sessions.revokedAt),
        ),
      );
  }
}
