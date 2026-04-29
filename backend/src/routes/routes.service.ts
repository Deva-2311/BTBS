import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Route } from './route.entity';

@Injectable()
export class RoutesService {
  constructor(@InjectRepository(Route) private repo: Repository<Route>) {}
  findAll()                           { return this.repo.find(); }
  findOne(id: number)                 { return this.repo.findOneBy({ route_id: id }); }
  create(data: Partial<Route>)        { return this.repo.save(this.repo.create(data)); }
  async update(id: number, data: Partial<Route>) {
    await this.repo.update(id, data); return this.findOne(id);
  }
  async remove(id: number) {
    const route = await this.findOne(id);
    if (!route) throw new NotFoundException('Transit corridor not found');

    const scheduleCount = await this.repo.manager.getRepository('Schedule').countBy({ route_id: id });
    if (scheduleCount > 0) {
      throw new BadRequestException('Cannot decommission transit corridor with active voyage schedules. Re-route or cancel all voyages on this path first.');
    }

    return this.repo.delete(id);
  }
}
