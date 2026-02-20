import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, name: 'Ali' },
    { id: 2, name: 'Ahmed' },
  ];

  findAll() {
    return this.users;
  }
}
