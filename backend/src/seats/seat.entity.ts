import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { Bus } from '../buses/bus.entity';

@Entity('seats')
export class Seat {
  @PrimaryGeneratedColumn()
  seat_id: number;

  @ManyToOne(() => Bus, (b) => b.seats)
  @JoinColumn({ name: 'bus_id' })
  bus: Bus;

  @Column()
  bus_id: number;

  @Column({ length: 10 })
  seat_number: string;

  @Column({ length: 20, default: 'Aisle' })
  seat_type: string;

  @Column({ length: 10, default: 'Lower' })
  deck: string;
}
