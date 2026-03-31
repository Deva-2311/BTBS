import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Route } from './route.entity';
import { RoutesService } from './routes.service';
import { RoutesController } from './routes.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Route])],
  providers: [RoutesService],
  controllers: [RoutesController],
  exports: [TypeOrmModule],
})
export class RoutesModule {}
