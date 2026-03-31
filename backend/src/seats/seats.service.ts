import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seat } from './seat.entity';

@Injectable()
export class SeatsService {
  constructor(@InjectRepository(Seat) private repo: Repository<Seat>) {}
  findByBus(busId: number) { return this.repo.find({ where: { bus_id: busId } }); }
  findAll()                { return this.repo.find(); }
}
