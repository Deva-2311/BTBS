import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany,
} from 'typeorm';
import { Schedule } from '../schedules/schedule.entity';
import { Seat } from '../seats/seat.entity';

@Entity('buses')
export class Bus {
  @PrimaryGeneratedColumn()
  bus_id: number;

  @Column({ length: 20, unique: true })
  bus_number: string;

  @Column({ length: 100 })
  bus_name: string;

  @Column({ length: 20 })
  bus_type: string;

  @Column()
  total_seats: number;

  @Column({ type: 'text', nullable: true })
  amenities: string;

  @Column({ default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => Schedule, (s) => s.bus)
  schedules: Schedule[];

  @OneToMany(() => Seat, (s) => s.bus)
  seats: Seat[];
}
