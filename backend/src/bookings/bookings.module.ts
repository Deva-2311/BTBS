import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { Passenger } from './passenger.entity';
import { BookedSeat } from './booked-seat.entity';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Booking, Passenger, BookedSeat])],
  providers: [BookingsService],
  controllers: [BookingsController],
  exports: [TypeOrmModule],
})
export class BookingsModule {}
