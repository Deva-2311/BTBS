import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Schedule } from './schedule.entity';

@Injectable()
export class SchedulesService {
  constructor(@InjectRepository(Schedule) private repo: Repository<Schedule>) {}

  findAll() {
    return this.repo.find({ relations: ['bus', 'route'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { schedule_id: id }, relations: ['bus', 'route'] });
  }

  search(source: string, destination: string, date: string) {
    return this.repo
      .createQueryBuilder('s')
      .innerJoinAndSelect('s.bus', 'b')
      .innerJoinAndSelect('s.route', 'r')
      .where('r.source_city ILIKE :src', { src: `%${source}%` })
      .andWhere('r.destination_city ILIKE :dst', { dst: `%${destination}%` })
      .andWhere('s.travel_date = :date', { date })
      .andWhere('s.status = :status', { status: 'Active' })
      .andWhere('s.available_seats > 0')
      .getMany();
  }

  create(data: Partial<Schedule>)  { return this.repo.save(this.repo.create(data)); }

  async update(id: number, data: Partial<Schedule>) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  remove(id: number) { return this.repo.delete(id); }
}
