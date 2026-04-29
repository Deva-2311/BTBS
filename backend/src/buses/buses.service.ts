import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bus } from './bus.entity';

@Injectable()
export class BusesService {
  constructor(@InjectRepository(Bus) private repo: Repository<Bus>) {}

  findAll()                    { return this.repo.find(); }
  findOne(id: number)          { return this.repo.findOneBy({ bus_id: id }); }
  create(data: Partial<Bus>)   { return this.repo.save(this.repo.create(data)); }

  async update(id: number, data: Partial<Bus>) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    const bus = await this.findOne(id);
    if (!bus) throw new NotFoundException('Bus not found');

    // Check for active schedules
    const scheduleCount = await this.repo.manager.getRepository('Schedule').countBy({ bus_id: id });
    if (scheduleCount > 0) {
      throw new BadRequestException('Cannot decommission vessel with active schedule assignments. Clear or reassign all voyages first.');
    }

    return this.repo.remove(bus);
  }
}
