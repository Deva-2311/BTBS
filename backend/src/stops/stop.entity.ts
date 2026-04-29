import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';

@Entity('stops')
export class Stop {
  @PrimaryGeneratedColumn()
  stop_id: number;

  @ManyToOne('Route', 'stops')
  @JoinColumn({ name: 'route_id' })
  route: any;

  @Column()
  route_id: number;

  @Column({ length: 100 })
  stop_name: string;

  @Column()
  stop_order: number;

  @Column({ default: 0 })
  arrival_offset_mins: number;

  @Column({ default: 0 })
  departure_offset_mins: number;
}
