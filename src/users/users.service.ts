import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'Hazel Jesus',
      phone: '1472583690',
    },
    {
      id: 2,
      name: 'Nata Cano',
      phone: '0963852741',
    },
  ];
  getUser() {
    return this.users;
  }
}
