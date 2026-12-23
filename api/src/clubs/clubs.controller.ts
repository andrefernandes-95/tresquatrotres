import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  Query,
} from '@nestjs/common';
import { ClubsService } from './clubs.service.js';
import { CreateClubDto } from './dto/create-club.dto.js';
import { Errors } from '../constants/errors.js';

@Controller('clubs')
export class ClubsController {
  constructor(private readonly clubsService: ClubsService) {}

  @Get()
  findAll() {
    return this.clubsService.findAll();
  }

  @Get('by-domain')
  findByDomain(@Query('hostname') hostname?: string) {
    if (!hostname?.trim()) {
      throw new BadRequestException(Errors.HOSTNAME_REQUIRED);
    }

    return this.clubsService.findByHostname(hostname);
  }

  @Post()
  create(@Body() input: CreateClubDto) {
    return this.clubsService.create(input);
  }
}
