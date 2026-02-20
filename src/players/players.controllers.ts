import { Controller, Get, Post, Body } from '@nestjs/common';
import { PlayersService } from './players.service';

@Controller('/api/players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  @Post()
  create(@Body() body: any) {
    return this.playersService.create(body);
  }

  @Get()
  findAll() {
    return this.playersService.findAll();
  }
}
