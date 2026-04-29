import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stop } from './stop.entity';

@Injectable()
export class StopsService {
  constructor(@InjectRepository(Stop) private repo: Repository<Stop>) {}

  findAll() {
    return this.repo.find({ order: { route_id: 'ASC', stop_order: 'ASC' } });
  }

  findOne(id: number) {
    return this.repo.findOneBy({ stop_id: id });
  }

  findByRoute(routeId: number) {
    return this.repo.find({
      where: { route_id: routeId },
      order: { stop_order: 'ASC' },
    });
  }

  create(data: Partial<Stop>) {
    return this.repo.save(this.repo.create(data));
  }

  async update(id: number, data: Partial<Stop>) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    const stop = await this.findOne(id);
    if (!stop) throw new NotFoundException('Stop not found');
    return this.repo.delete(id);
  }
}
