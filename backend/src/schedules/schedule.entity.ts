import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn, OneToMany,
} from 'typeorm';

@Entity('schedules')
export class Schedule {
  @PrimaryGeneratedColumn()
  schedule_id: number;

  @ManyToOne('Bus', 'schedules')
  @JoinColumn({ name: 'bus_id' })
  bus: any;

  @Column()
  bus_id: number;

  @ManyToOne('Route', 'schedules')
  @JoinColumn({ name: 'route_id' })
  route: any;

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

  @OneToMany('Booking', 'schedule')
  bookings: any[];
}
