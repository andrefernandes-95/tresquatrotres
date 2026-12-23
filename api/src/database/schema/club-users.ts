import {
  pgTable,
  text,
  uuid,
  timestamp,
  pgEnum,
  unique,
} from 'drizzle-orm/pg-core';
import { clubs } from './clubs.js';
import { users } from './users.js';

export const clubRole = pgEnum('club_role', ['admin', 'editor']);

export const clubUsers = pgTable(
  'club_users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    clubId: uuid()
      .notNull()
      .references(() => clubs.id),
    userId: uuid()
      .notNull()
      .references(() => users.id),
    role: clubRole('role').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    // Prevent a user from having two or more relations to a club. If a different access is needed, we change the user role
    unique('club_users_club_id_user_id_unique').on(table.clubId, table.userId),
  ],
);
