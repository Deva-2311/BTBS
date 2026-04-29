import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}
  findAll()                 { return this.repo.find(); }
  findOne(id: number)       { return this.repo.findOneBy({ user_id: id }); }
  async update(id: number, data: Partial<User>) {
    await this.repo.update(id, data); return this.findOne(id);
  }

  async remove(id: number) {
    const user = await this.findOne(id);
    if (!user) throw new NotFoundException('Personnel record not found');

    const bookingCount = await this.repo.manager.getRepository('Booking').countBy({ user_id: id });
    if (bookingCount > 0) {
      throw new BadRequestException('Cannot purge personnel record with active or historical booking data. Archive the user instead to preserve audit trails.');
    }

    return this.repo.delete(id);
  }
}
