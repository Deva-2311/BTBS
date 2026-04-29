import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { Seat } from '../seats/seat.entity';

@Entity('booked_seats')
export class BookedSeat {
  @PrimaryGeneratedColumn()
  booked_seat_id: number;

  @ManyToOne('Booking', 'bookedSeats')
  @JoinColumn({ name: 'booking_id' })
  booking: any;

  @Column()
  booking_id: number;

  @Column()
  seat_id: number;

  @ManyToOne(() => Seat)
  @JoinColumn({ name: 'seat_id' })
  seat: Seat;

  @Column()
  schedule_id: number;
}
