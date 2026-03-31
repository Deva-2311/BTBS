import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './booking.entity';
import { Passenger } from './passenger.entity';
import { BookedSeat } from './booked-seat.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)    private bookingRepo: Repository<Booking>,
    @InjectRepository(Passenger)  private passengerRepo: Repository<Passenger>,
    @InjectRepository(BookedSeat) private seatRepo: Repository<BookedSeat>,
  ) {}

  async create(data: any) {
    // Generate reference
    const seq = (await this.bookingRepo.count()) + 1;
    const ref = `BTBS-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${seq.toString().padStart(4, '0')}`;

    const booking = this.bookingRepo.create({
      user_id:        data.user_id,
      schedule_id:    data.schedule_id,
      booking_reference: ref,
      total_amount:   data.total_amount,
      num_passengers: data.passengers?.length || 1,
      booking_status: 'Confirmed',
    });

    const saved = await this.bookingRepo.save(booking);

    // Save passengers
    if (data.passengers?.length) {
      const ppList = data.passengers.map((p: any) =>
        this.passengerRepo.create({ ...p, booking_id: saved.booking_id })
      );
      await this.passengerRepo.save(ppList);
    }

    // Save booked seats
    if (data.seat_ids?.length) {
      const seats = data.seat_ids.map((sId: number) =>
        this.seatRepo.create({ booking_id: saved.booking_id, seat_id: sId, schedule_id: data.schedule_id })
      );
      await this.seatRepo.save(seats);
    }

    return this.findOne(saved.booking_id);
  }

  findOne(id: number) {
    return this.bookingRepo.findOne({
      where: { booking_id: id },
      relations: ['user', 'schedule', 'schedule.route', 'schedule.bus', 'passengers', 'bookedSeats', 'payment', 'cancellation'],
    });
  }

  findByUser(userId: number) {
    return this.bookingRepo.find({
      where: { user_id: userId },
      relations: ['schedule', 'schedule.route', 'schedule.bus', 'payment'],
      order: { created_at: 'DESC' },
    });
  }

  findAll() {
    return this.bookingRepo.find({
      relations: ['user', 'schedule', 'schedule.route', 'payment'],
      order: { created_at: 'DESC' },
    });
  }

  async cancel(id: number) {
    const booking = await this.findOne(id);
    if (!booking) throw new NotFoundException('Booking not found');
    booking.booking_status = 'Cancelled';
    return this.bookingRepo.save(booking);
  }
}
