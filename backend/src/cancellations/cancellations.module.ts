import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cancellation } from './cancellation.entity';
import { Booking } from '../bookings/booking.entity';
import { CancellationsService } from './cancellations.service';
import { CancellationsController } from './cancellations.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Cancellation, Booking])],
  providers: [CancellationsService],
  controllers: [CancellationsController],
})
export class CancellationsModule {}
