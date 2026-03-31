import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany,
} from 'typeorm';
import { Booking } from '../bookings/booking.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  user_id: number;

  @Column({ length: 100 })
  full_name: string;

  @Column({ length: 150, unique: true })
  email: string;

  @Column({ length: 15, unique: true })
  phone: string;

  @Column({ length: 255 })
  password_hash: string;

  @Column({ type: 'date', nullable: true })
  date_of_birth: string;

  @Column({ length: 10, nullable: true })
  gender: string;

  @Column({ type: 'text', nullable: true })
  address: string;

  @Column({ default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => Booking, (b) => b.user)
  bookings: Booking[];
}
