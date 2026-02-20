import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Player } from './player.entity';

@Injectable()
export class PlayersService {
  constructor(
    @InjectRepository(Player)
    private playerRepository: Repository<Player>,
  ) {}

  // Add Player
  async create(data: Partial<Player>) {
    const player = this.playerRepository.create(data);
    return this.playerRepository.save(player);
  }

  // Get All Players
  async findAll() {
    return this.playerRepository.find();
  }
}
