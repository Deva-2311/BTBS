import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { Passenger } from './passenger.entity';
import { BookedSeat } from './booked-seat.entity';
import { Schedule } from '../schedules/schedule.entity';
import { Seat } from '../seats/seat.entity';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';

import { CancellationsModule } from '../cancellations/cancellations.module';

@Module({
  imports: [
      TypeOrmModule.forFeature([Booking, Passenger, BookedSeat, Schedule, Seat]),
      CancellationsModule
  ],
  providers: [BookingsService],
  controllers: [BookingsController],
  exports: [TypeOrmModule, BookingsService],
})
export class BookingsModule {}
