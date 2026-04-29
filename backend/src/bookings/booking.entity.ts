import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn, OneToMany, OneToOne,
} from 'typeorm';
import type { User } from '../users/user.entity';
import type { Schedule } from '../schedules/schedule.entity';
import type { Payment } from '../payments/payment.entity';
import type { Cancellation } from '../cancellations/cancellation.entity';
import type { Passenger } from './passenger.entity';
import type { BookedSeat } from './booked-seat.entity';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn()
  booking_id: number;

  @ManyToOne('User', 'bookings')
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  user_id: number;

  @ManyToOne('Schedule', 'bookings')
  @JoinColumn({ name: 'schedule_id' })
  schedule: Schedule;

  @Column()
  schedule_id: number;

  @Column({ length: 20, unique: true })
  booking_reference: string;

  @Column({ type: 'timestamp', default: () => 'NOW()' })
  booking_date: Date;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  total_amount: number;

  @Column({ length: 20, default: 'Confirmed' })
  booking_status: string;

  @Column()
  num_passengers: number;

  @CreateDateColumn()
  created_at: Date;

  @OneToOne('Payment', 'booking')
  payment: Payment;

  @OneToOne('Cancellation', 'booking')
  cancellation: Cancellation;

  @OneToMany('Passenger', 'booking', { cascade: true })
  passengers: Passenger[];

  @OneToMany('BookedSeat', 'booking', { cascade: true })
  bookedSeats: BookedSeat[];
}
