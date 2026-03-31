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

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('BTBS_DB_HOST', 'localhost'),
        port: +config.get<number>('BTBS_DB_PORT', 5432),
        username: config.get('BTBS_DB_USERNAME', 'postgres'),
        password: config.get('BTBS_DB_PASSWORD', 'postgres'),
        database: config.get('BTBS_DB_NAME', 'btbs_db'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: false, // Use schema.sql manually
        logging: false,
      }),
    }),
    AuthModule,
    UsersModule,
    AdminModule,
    BusesModule,
    RoutesModule,
    SchedulesModule,
    SeatsModule,
    BookingsModule,
    PaymentsModule,
    CancellationsModule,
    ReportsModule,
  ],
})
export class AppModule {}
