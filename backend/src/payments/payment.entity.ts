import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  OneToOne, JoinColumn,
} from 'typeorm';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn()
  payment_id: number;

  @OneToOne('Booking', 'payment')
  @JoinColumn({ name: 'booking_id' })
  booking: any;

  @Column({ unique: true })
  booking_id: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  amount: number;

  @Column({ length: 30 })
  payment_method: string;

  @Column({ length: 20, default: 'Pending' })
  payment_status: string;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: true })
  transaction_id: string | null;

  @CreateDateColumn()
  payment_date: Date;
}
