import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  OneToOne, JoinColumn,
} from 'typeorm';
import { Booking } from '../bookings/booking.entity';

@Entity('cancellations')
export class Cancellation {
  @PrimaryGeneratedColumn()
  cancellation_id: number;

  @OneToOne(() => Booking, (b) => b.cancellation)
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @Column({ unique: true })
  booking_id: number;

  @CreateDateColumn()
  cancellation_date: Date;

  @Column({ type: 'text', nullable: true })
  reason: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  refund_amount: number;

  @Column({ default: 0 })
  refund_percentage: number;

  @Column({ length: 20, default: 'Pending' })
  refund_status: string;
}
