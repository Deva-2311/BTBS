import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn, OneToMany, OneToOne,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Schedule } from '../schedules/schedule.entity';
import { Payment } from '../payments/payment.entity';
import { Cancellation } from '../cancellations/cancellation.entity';
import { Passenger } from './passenger.entity';
import { BookedSeat } from './booked-seat.entity';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn()
  booking_id: number;

  @ManyToOne(() => User, (u) => u.bookings)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  user_id: number;

  @ManyToOne(() => Schedule, (s) => s.bookings)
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

  @OneToOne(() => Payment, (p) => p.booking)
  payment: Payment;

  @OneToOne(() => Cancellation, (c) => c.booking)
  cancellation: Cancellation;

  @OneToMany(() => Passenger, (p) => p.booking, { cascade: true })
  passengers: Passenger[];

  @OneToMany(() => BookedSeat, (bs) => bs.booking, { cascade: true })
  bookedSeats: BookedSeat[];
}
