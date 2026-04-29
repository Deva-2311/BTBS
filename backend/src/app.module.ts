import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { AdminModule } from './admin/admin.module';
import { BusesModule } from './buses/buses.module';
import { RoutesModule } from './routes/routes.module';
import { SchedulesModule } from './schedules/schedules.module';
import { BookingsModule } from './bookings/bookings.module';
import { PaymentsModule } from './payments/payments.module';
import { CancellationsModule } from './cancellations/cancellations.module';
import { ReportsModule } from './reports/reports.module';
import { SeatsModule } from './seats/seats.module';
import { StopsModule } from './stops/stops.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '231106',
      database: 'btbs_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false,
      logging: false,
    }),
    AuthModule,
    UsersModule,
    AdminModule,
    BusesModule,
    RoutesModule,
    SchedulesModule,
    SeatsModule,
    StopsModule,
    BookingsModule,
    PaymentsModule,
    CancellationsModule,
    ReportsModule,
  ],
})
export class AppModule {}
