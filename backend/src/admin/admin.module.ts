import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Admin } from './admin.entity';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';

import { Booking } from '../bookings/booking.entity';
import { Payment } from '../payments/payment.entity';
import { Bus } from '../buses/bus.entity';
import { Schedule } from '../schedules/schedule.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Admin, Booking, Payment, Bus, Schedule])],
  providers: [AdminService],
  controllers: [AdminController],
})
export class AdminModule {}
