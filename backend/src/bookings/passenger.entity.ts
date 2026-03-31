import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { Booking } from './booking.entity';

@Entity('passengers')
export class Passenger {
  @PrimaryGeneratedColumn()
  passenger_id: number;

  @ManyToOne(() => Booking, (b) => b.passengers)
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @Column()
  booking_id: number;

  @Column({ length: 100 })
  name: string;

  @Column()
  age: number;

  @Column({ length: 10, nullable: true })
  gender: string;

  @Column({ length: 30, nullable: true })
  id_type: string;

  @Column({ length: 50, nullable: true })
  id_number: string;
}
