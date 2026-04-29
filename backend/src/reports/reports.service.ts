import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from '../bookings/booking.entity';
import { Payment } from '../payments/payment.entity';
import { Cancellation } from '../cancellations/cancellation.entity';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Booking)      private bookingRepo: Repository<Booking>,
    @InjectRepository(Payment)      private paymentRepo: Repository<Payment>,
    @InjectRepository(Cancellation) private cancelRepo: Repository<Cancellation>,
  ) {}

  async daily() {
    return this.bookingRepo
      .createQueryBuilder('b')
      .select("DATE(b.booking_date)", 'date')
      .addSelect('COUNT(*)', 'total_bookings')
      .addSelect('SUM(b.total_amount)', 'total_revenue')
      .groupBy("DATE(b.booking_date)")
      .orderBy('date', 'DESC')
      .limit(30)
      .getRawMany();
  }

  async revenue() {
    return this.paymentRepo
      .createQueryBuilder('p')
      .select('p.payment_method', 'method')
      .addSelect('COUNT(*)', 'count')
      .addSelect('SUM(p.amount)', 'total')
      .where("p.payment_status = 'Success'")
      .groupBy('p.payment_method')
      .getRawMany();
  }

  async busWise() {
    return this.bookingRepo
      .createQueryBuilder('b')
      .innerJoin('b.schedule', 's')
      .innerJoin('s.bus', 'bus')
      .innerJoin('s.route', 'r')
      .select('bus.bus_name', 'bus_name')
      .addSelect('bus.bus_number', 'bus_number')
      .addSelect("r.source_city || ' → ' || r.destination_city", 'route')
      .addSelect('COUNT(b.booking_id)', 'total_bookings')
      .addSelect('SUM(b.total_amount)', 'total_revenue')
      .where("b.booking_status = 'Confirmed'")
      .groupBy('bus.bus_name, bus.bus_number, r.source_city, r.destination_city')
      .orderBy('total_bookings', 'DESC')
      .getRawMany();
  }

  async summary() {
    const total    = await this.bookingRepo.count();
    const confirmed = await this.bookingRepo.count({ where: { booking_status: 'Confirmed' } });
    const cancelled = await this.bookingRepo.count({ where: { booking_status: 'Cancelled' } });
    const revenue   = await this.bookingRepo
      .createQueryBuilder('b')
      .select('SUM(b.total_amount)', 'total')
      .where("b.booking_status = 'Confirmed'")
      .getRawOne();
    return { total, confirmed, cancelled, total_revenue: revenue?.total || 0 };
  }

  async userBookings() {
    return this.bookingRepo
      .createQueryBuilder('b')
      .innerJoin('b.user', 'u')
      .innerJoin('b.schedule', 's')
      .innerJoin('s.bus', 'bus')
      .innerJoin('s.route', 'r')
      .select('u.full_name', 'user_name')
      .addSelect('u.email', 'user_email')
      .addSelect('bus.bus_name', 'bus_name')
      .addSelect('bus.bus_number', 'bus_number')
      .addSelect("r.source_city || ' → ' || r.destination_city", 'route')
      .addSelect('b.booking_date', 'booking_date')
      .addSelect('b.booking_status', 'status')
      .addSelect('b.num_passengers', 'passengers')
      .addSelect('b.total_amount', 'amount')
      .orderBy('b.booking_date', 'DESC')
      .limit(100)
      .getRawMany();
  }
}
