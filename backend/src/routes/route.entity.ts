import {
  Entity, PrimaryGeneratedColumn, Column, OneToMany,
} from 'typeorm';
import { Schedule } from '../schedules/schedule.entity';

@Entity('routes')
export class Route {
  @PrimaryGeneratedColumn()
  route_id: number;

  @Column({ length: 100 })
  route_name: string;

  @Column({ length: 100 })
  source_city: string;

  @Column({ length: 100 })
  destination_city: string;

  @Column({ type: 'numeric', precision: 8, scale: 2 })
  distance_km: number;

  @Column({ type: 'interval' })
  estimated_duration: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  base_fare: number;

  @Column({ default: true })
  is_active: boolean;

  @OneToMany('Schedule', 'route')
  schedules: any[];

  @OneToMany('Stop', 'route')
  stops: any[];
}
