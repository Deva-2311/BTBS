import { Injectable, NotFoundException, BadRequestException, ConflictException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, In } from 'typeorm';
import { Booking } from './booking.entity';
import { Passenger } from './passenger.entity';
import { BookedSeat } from './booked-seat.entity';
import { Schedule } from '../schedules/schedule.entity';
import { Seat } from '../seats/seat.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { CancellationsService } from '../cancellations/cancellations.service';
import * as crypto from 'crypto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)    private bookingRepo: Repository<Booking>,
    @InjectRepository(Passenger)  private passengerRepo: Repository<Passenger>,
    @InjectRepository(BookedSeat) private seatRepo: Repository<BookedSeat>,
    @InjectRepository(Schedule)   private scheduleRepo: Repository<Schedule>,
    @InjectRepository(Seat)       private seatMasterRepo: Repository<Seat>,
    private cancelSvc: CancellationsService,
    private dataSource: DataSource,
  ) {}

  async create(dto: CreateBookingDto, userId: number) {
    const { schedule_id, seat_ids, passengers } = dto;

    // 1. Fetch Schedule with Route and Bus info
    const schedule = await this.scheduleRepo.findOne({
      where: { schedule_id },
      relations: ['bus', 'route'],
    });

    if (!schedule) throw new NotFoundException('Schedule not found');
    if (schedule.status !== 'Active') throw new BadRequestException('Schedule is not active');
    const todayStr = new Date().toISOString().split('T')[0];
    if (schedule.travel_date < todayStr) {
        throw new BadRequestException('Cannot book for past dates');
    }

    // 2. Validate Seat Count vs Passenger Count
    if (seat_ids.length !== passengers.length) {
      throw new BadRequestException('Number of seats must match number of passengers');
    }

    if (schedule.available_seats < seat_ids.length) {
      throw new BadRequestException('Not enough seats available');
    }

    // 3. Validate Seat Ownership (Seats must belong to the scheduled bus)
    const seatsMaster = await this.seatMasterRepo.find({
      where: { seat_id: In(seat_ids), bus_id: schedule.bus_id }
    });

    if (seatsMaster.length !== seat_ids.length) {
      throw new BadRequestException('One or more selected seats do not belong to this bus');
    }

    // 4. Idempotency Check — if the user already has a Pending booking for this
    //    schedule with the same seats (e.g., retrying after a failed payment),
    //    return that booking so they can proceed to payment without re-booking.
    const existingPending = await this.bookingRepo.findOne({
      where: { user_id: userId, schedule_id, booking_status: 'Pending' },
      relations: ['bookedSeats'],
    });

    if (existingPending) {
      const existingSeatIds = existingPending.bookedSeats
        .map(bs => bs.seat_id)
        .sort((a, b) => a - b);
      const requestedSeatIds = [...seat_ids].sort((a, b) => a - b);

      if (JSON.stringify(existingSeatIds) === JSON.stringify(requestedSeatIds)) {
        // Same user, same schedule, same seats — safe to reuse the pending booking
        return this.findOne(existingPending.booking_id);
      }
    }

    // 5. Double Booking Check (Race condition prevention logic)
    // We use the transaction to lock these rows or check existence
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Check if any of these seats are already booked for this schedule
      const alreadyBooked = await queryRunner.manager.find(BookedSeat, {
        where: { schedule_id, seat_id: In(seat_ids) }
      });

      if (alreadyBooked.length > 0) {
        throw new ConflictException('One or more selected seats are already booked');
      }

      // 5. Calculate Price
      const baseFare = Number(schedule.route.base_fare);
      const multiplier = Number(schedule.fare_multiplier);
      const totalAmount = baseFare * multiplier * seat_ids.length;

      // 6. Generate Reference
      const ref = `BTBS-${schedule_id}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

      // 7. Create Booking (Pending)
      const booking = queryRunner.manager.create(Booking, {
        user_id: userId,
        schedule_id,
        booking_reference: ref,
        total_amount: totalAmount,
        num_passengers: passengers.length,
        booking_status: 'Pending',
      });
      const savedBooking = await queryRunner.manager.save(booking);

      // 8. Save Passengers
      const passengerEntities = passengers.map(p => 
        queryRunner.manager.create(Passenger, { ...p, booking_id: savedBooking.booking_id })
      );
      await queryRunner.manager.save(passengerEntities);

      // 9. Save Booked Seats
      const bookedSeatEntities = seat_ids.map(sId =>
        queryRunner.manager.create(BookedSeat, { 
          booking_id: savedBooking.booking_id, 
          seat_id: sId, 
          schedule_id 
        })
      );
      await queryRunner.manager.save(bookedSeatEntities);

      await queryRunner.commitTransaction();
      return this.findOne(savedBooking.booking_id);

    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  findOne(id: number) {
    return this.bookingRepo.findOne({
      where: { booking_id: id },
      relations: ['user', 'schedule', 'schedule.route', 'schedule.bus', 'passengers', 'bookedSeats', 'bookedSeats.seat', 'payment', 'cancellation'],
    });
  }

  findByUser(userId: number) {
    return this.bookingRepo.find({
      where: { user_id: userId },
      relations: ['schedule', 'schedule.route', 'schedule.bus', 'payment', 'cancellation'],
      order: { created_at: 'DESC' },
    });
  }

  findAll() {
    return this.bookingRepo.find({
      relations: ['user', 'schedule', 'schedule.route', 'payment'],
      order: { created_at: 'DESC' },
    });
  }

  async cancel(id: number, requestingUser: any) {
    // We use the CancellationsService to handle all logic (seats, refund, status)
    return this.cancelSvc.cancel({ booking_id: id, reason: 'Voided by Administrator' }, requestingUser);
  }
}
