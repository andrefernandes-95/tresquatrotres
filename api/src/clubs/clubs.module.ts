import { Module } from '@nestjs/common';
import { ClubsService } from './clubs.service.js';
import { ClubsController } from './clubs.controller.js';
import { DatabaseModule } from '../database/database.module.js';

@Module({
  imports: [DatabaseModule],
  providers: [ClubsService],
  controllers: [ClubsController],
})
export class ClubsModule {}
