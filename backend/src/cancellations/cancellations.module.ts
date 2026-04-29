import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cancellation } from './cancellation.entity';
import { Booking } from '../bookings/booking.entity';
import { BookedSeat } from '../bookings/booked-seat.entity';
import { Schedule } from '../schedules/schedule.entity';
import { CancellationsService } from './cancellations.service';
import { CancellationsController } from './cancellations.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Cancellation, Booking, BookedSeat, Schedule])],
  providers: [CancellationsService],
  controllers: [CancellationsController],
  exports: [TypeOrmModule, CancellationsService],
})
export class CancellationsModule {}
