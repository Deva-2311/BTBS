import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { Booking } from './booking.entity';
import { Seat } from '../seats/seat.entity';
import { Schedule } from '../schedules/schedule.entity';

@Entity('booked_seats')
export class BookedSeat {
  @PrimaryGeneratedColumn()
  booked_seat_id: number;

  @ManyToOne(() => Booking, (b) => b.bookedSeats)
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @Column()
  booking_id: number;

  @Column()
  seat_id: number;

  @Column()
  schedule_id: number;
}
