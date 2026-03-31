import { Injectable } from '@nestjs/common';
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
  remove(id: number)                  { return this.repo.delete(id); }
}
