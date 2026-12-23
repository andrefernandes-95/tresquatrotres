import { pgTable, text, uuid, timestamp } from 'drizzle-orm/pg-core';
import { clubs } from './clubs.js';

export const clubDomains = pgTable('club_domains', {
  id: uuid('id').primaryKey().defaultRandom(),
  clubId: uuid('club_id')
    .notNull()
    .references(() => clubs.id),
  hostname: text('hostname').notNull().unique(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});
