import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './admin.entity';
import { Booking } from '../bookings/booking.entity';
import { Payment } from '../payments/payment.entity';
import { Bus } from '../buses/bus.entity';
import { Schedule } from '../schedules/schedule.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin) private repo: Repository<Admin>,
    @InjectRepository(Booking) private bookingRepo: Repository<Booking>,
    @InjectRepository(Payment) private paymentRepo: Repository<Payment>,
    @InjectRepository(Bus)     private busRepo: Repository<Bus>,
    @InjectRepository(Schedule) private scheduleRepo: Repository<Schedule>,
  ) {}

  findAll() { return this.repo.find(); }

  async getDashboardStats() {
    const totalBookings = await this.bookingRepo.count();
    
    const revenueResult = await this.paymentRepo
      .createQueryBuilder('p')
      .select('SUM(p.amount)', 'total')
      .where("p.payment_status = 'Success'")
      .getRawOne();

    const activeBuses = await this.busRepo.count({ where: { is_active: true } });
    
    const upcomingSchedules = await this.scheduleRepo.count({
      where: { status: 'Active' }
    });

    return {
      total_bookings: totalBookings,
      total_revenue: parseFloat(revenueResult.total || '0'),
      active_buses: activeBuses,
      upcoming_schedules: upcomingSchedules,
      timestamp: new Date(),
    };
  }
}
