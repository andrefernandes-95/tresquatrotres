import { Inject, Injectable } from '@nestjs/common';
import { type Database, DATABASE } from '../database/database.provider.js';
import { clubs } from '../database/schema/clubs.js';
import { CreateClubDto } from './dto/create-club.dto.js';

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
}
