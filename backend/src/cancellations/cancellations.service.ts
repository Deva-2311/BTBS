import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Cancellation } from './cancellation.entity';
import { Booking } from '../bookings/booking.entity';
import { BookedSeat } from '../bookings/booked-seat.entity';
import { Schedule } from '../schedules/schedule.entity';
import { CreateCancellationDto } from './dto/create-cancellation.dto';

@Injectable()
export class CancellationsService {
  constructor(
    @InjectRepository(Cancellation) private cancelRepo: Repository<Cancellation>,
    @InjectRepository(Booking)      private bookingRepo: Repository<Booking>,
    private dataSource: DataSource,
  ) {}

  async cancel(dto: CreateCancellationDto, requestingUser: any) {
    const { booking_id, reason } = dto;
    const userId = requestingUser.userId;

    // 1. Fetch Booking with Schedule details
    const booking = await this.bookingRepo.findOne({
      where: { booking_id },
      relations: ['schedule', 'schedule.bus'],
    });

    if (!booking) throw new NotFoundException('Booking not found');

    // 2. Ownership Check (Admins bypass)
    if (requestingUser.role !== 'admin' && booking.user_id !== userId) {
        throw new ForbiddenException('You do not have permission to cancel this booking');
    }

    // 3. Lifecycle Check
    if (booking.booking_status === 'Cancelled') {
        throw new BadRequestException('Booking is already cancelled');
    }

    // 4. Timeline Check (Cannot cancel if travel date has passed or trip started)
    // Robust date parsing: ensure we handle both strings and Date objects
    const travelDate = new Date(booking.schedule.travel_date);
    const travelDateStr = travelDate.toISOString().split('T')[0];
    const departureTimeStr = booking.schedule.departure_time; // HH:mm:ss
    const departureDateTime = new Date(`${travelDateStr}T${departureTimeStr}`);
    
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // Midnight today
    const travelDateOnly = new Date(travelDate.getFullYear(), travelDate.getMonth(), travelDate.getDate());

    const hoursToDeparture = (departureDateTime.getTime() - now.getTime()) / (1000 * 3600);

    // RESTRICTION LOGIC:
    if (requestingUser.role === 'admin') {
        // Admin can only manipulate today and future
        if (travelDateOnly < today) {
            throw new BadRequestException('Administrators can only visualize history. Cancellation is restricted to today and future bookings.');
        }
    } else {
        // Users follow strict time check
        if (hoursToDeparture < 0) {
            throw new BadRequestException('Cannot cancel a trip that has already departed or passed');
        }
    }

    // 5. Start Transaction for Atomic Cancellation
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
        // 6. Refund Calculation Logic
        let refundPct = 0;
        if (hoursToDeparture > 48) {
            refundPct = 90;
        } else if (hoursToDeparture > 24) {
            refundPct = 75;
        } else if (hoursToDeparture > 12) {
            refundPct = 50;
        } else {
            refundPct = 0;
        }

        const refundAmount = Number(booking.total_amount) * (refundPct / 100);

        // 7. Create Cancellation Record
        const cancellation = queryRunner.manager.create(Cancellation, {
            booking_id,
            reason: reason || 'User requested cancellation',
            refund_amount: Math.round(refundAmount * 100) / 100,
            refund_percentage: refundPct,
            refund_status: refundAmount > 0 ? 'Pending' : 'Processed',
        });
        await queryRunner.manager.save(cancellation);

        // 8. Update Booking Status
        await queryRunner.manager.update(Booking, booking_id, {
            booking_status: 'Cancelled'
        });

        // 9. Release Seats (Delete from booked_seats)
        await queryRunner.manager.delete(BookedSeat, { booking_id });

        await queryRunner.commitTransaction();
        return {
            message: 'Booking cancelled successfully',
            refund_percentage: refundPct,
            refund_amount: cancellation.refund_amount,
            old_status: booking.booking_status,
            new_status: 'Cancelled'
        };

    } catch (err) {
        await queryRunner.rollbackTransaction();
        throw err;
    } finally {
        await queryRunner.release();
    }
  }

  findAll() {
    return this.cancelRepo.find({
      relations: ['booking', 'booking.user', 'booking.schedule'],
      order: { cancellation_date: 'DESC' },
    });
  }
}
