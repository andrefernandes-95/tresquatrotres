import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { type Database, DATABASE } from '../database/database.provider.js';
import { clubs } from '../database/schema/clubs.js';
import { CreateClubDto } from './dto/create-club.dto.js';
import { clubDomains } from '../database/schema/club-domains.js';
import { eq } from 'drizzle-orm';
import { Errors } from '../constants/errors.js';

@Injectable()
export class ClubsService {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  async findAll() {
    return this.db.select().from(clubs);
  }

  async create(input: CreateClubDto) {
    const [club] = await this.db
      .insert(clubs)
      .values({
        name: input.name,
      })
      .returning();

    return club;
  }

  async findByHostname(hostname: string) {
    const normalizedHostname = hostname.trim().toLowerCase().replace(/\.$/, '');

    const [club] = await this.db
      .select({
        id: clubs.id,
        name: clubs.name,
      })
      .from(clubs)
      .innerJoin(clubDomains, eq(clubDomains.clubId, clubs.id))
      .where(eq(clubDomains.hostname, normalizedHostname))
      .limit(1);

    if (!club) {
      throw new NotFoundException(Errors.CLUB_NOT_FOUND_FOR_DOMAIN);
    }

    return club;
  }
}
