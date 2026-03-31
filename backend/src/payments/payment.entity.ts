import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  OneToOne, JoinColumn,
} from 'typeorm';
import { Booking } from '../bookings/booking.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn()
  payment_id: number;

  @OneToOne(() => Booking, (b) => b.payment)
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @Column({ unique: true })
  booking_id: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  amount: number;

  @Column({ length: 30 })
  payment_method: string;

  @Column({ length: 20, default: 'Pending' })
  payment_status: string;

  @Column({ length: 100, unique: true, nullable: true })
  transaction_id: string;

  @CreateDateColumn()
  payment_date: Date;
}
