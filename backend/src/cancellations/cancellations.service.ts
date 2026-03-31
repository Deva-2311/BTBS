import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cancellation } from './cancellation.entity';
import { Booking } from '../bookings/booking.entity';

@Injectable()
export class CancellationsService {
  constructor(
    @InjectRepository(Cancellation) private cancelRepo: Repository<Cancellation>,
    @InjectRepository(Booking)      private bookingRepo: Repository<Booking>,
  ) {}

  async cancel(data: { booking_id: number; reason?: string }) {
    const booking = await this.bookingRepo.findOne({
      where: { booking_id: data.booking_id },
      relations: ['schedule'],
    });
    if (!booking)                              throw new NotFoundException('Booking not found');
    if (booking.booking_status === 'Cancelled') throw new BadRequestException('Already cancelled');

    // Refund logic based on hours left
    const travelDate  = new Date(booking.schedule.travel_date);
    const now         = new Date();
    const hoursLeft   = (travelDate.getTime() - now.getTime()) / (1000 * 3600);
    let pct = 0;
    if (hoursLeft > 48)       pct = 90;
    else if (hoursLeft > 24)  pct = 75;
    else if (hoursLeft > 12)  pct = 50;

    const refundAmount = Math.round(+booking.total_amount * pct / 100 * 100) / 100;

    // Update booking status
    booking.booking_status = 'Cancelled';
    await this.bookingRepo.save(booking);

    // Create cancellation record
    const cancellation = this.cancelRepo.create({
      booking_id:        data.booking_id,
      reason:            data.reason,
      refund_amount:     refundAmount,
      refund_percentage: pct,
      refund_status:     'Pending',
    });
    return this.cancelRepo.save(cancellation);
  }

  findAll() { return this.cancelRepo.find({ relations: ['booking'] }); }
}
