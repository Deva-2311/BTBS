import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn, OneToMany,
} from 'typeorm';
import { Bus } from '../buses/bus.entity';
import { Route } from '../routes/route.entity';
import { Booking } from '../bookings/booking.entity';

@Entity('schedules')
export class Schedule {
  @PrimaryGeneratedColumn()
  schedule_id: number;

  @ManyToOne(() => Bus, (b) => b.schedules)
  @JoinColumn({ name: 'bus_id' })
  bus: Bus;

  @Column()
  bus_id: number;

  @ManyToOne(() => Route, (r) => r.schedules)
  @JoinColumn({ name: 'route_id' })
  route: Route;

  @Column()
  route_id: number;

  @Column({ type: 'time' })
  departure_time: string;

  @Column({ type: 'time' })
  arrival_time: string;

  @Column({ type: 'date' })
  travel_date: string;

  @Column()
  available_seats: number;

  @Column({ type: 'numeric', precision: 4, scale: 2, default: 1.0 })
  fare_multiplier: number;

  @Column({ length: 20, default: 'Active' })
  status: string;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => Booking, (b) => b.schedule)
  bookings: Booking[];
}
