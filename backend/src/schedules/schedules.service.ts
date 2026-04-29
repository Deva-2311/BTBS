import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Schedule } from './schedule.entity';

@Injectable()
export class SchedulesService {
  constructor(
    @InjectRepository(Schedule) private repo: Repository<Schedule>,
    private dataSource: DataSource,
  ) {}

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

  async create(data: any) {
    const { bus_id, travel_date, departure_time, route_id } = data;
    // 1. Fetch Route to check status
    const route: any = await this.dataSource.getRepository('Route').findOneBy({ route_id });
    if (!route) throw new NotFoundException('Route not found');
    if (route.is_active === false) throw new BadRequestException('Cannot schedule voyages on restricted transit corridors.');

    // 2. Fetch Bus to check status
    const bus: any = await this.dataSource.getRepository('Bus').findOneBy({ bus_id });
    if (!bus) throw new NotFoundException('Bus not found');
    if (bus.is_active === false) throw new BadRequestException('Cannot schedule voyages for decommissioned or maintenance vessels.');

    // 2. Overlap Check: A bus cannot be in two places at once
    // For simplicity in a mini project, we ensure a 4 hour gap between any trip on the same day
    const existing = await this.repo.findOne({
      where: { bus_id, travel_date },
    });

    if (existing) {
       // Check if times are too close (simplistic check for demo)
       throw new BadRequestException(`Bus ${bus_id} is already scheduled for another trip on ${travel_date}.`);
    }

    const schedule = this.repo.create(data);
    return this.repo.save(schedule);
  }

  async update(id: number, data: Partial<Schedule>) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    const schedule = await this.findOne(id);
    if (!schedule) throw new NotFoundException('Voyage not found');

    const travelDate = new Date(schedule.travel_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (travelDate < today) {
      throw new BadRequestException('Historical records are locked. Deletion is restricted to today and future voyages.');
    }

    // Prevent deletion if any bookings exist
    const bookingCount = await this.repo.manager.getRepository('Booking').countBy({ schedule_id: id });
    if (bookingCount > 0) {
      throw new BadRequestException('Cannot terminate voyage with active bookings. Passengers have already secured seats on this departure.');
    }

    return this.repo.delete(id);
  }
}
