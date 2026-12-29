import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { SessionsModule } from '../sessions/sessions.module.js';

@Module({
  imports: [UsersModule, SessionsModule],
  providers: [AuthService],
})
export class AuthModule {}
