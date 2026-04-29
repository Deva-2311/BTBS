import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly svc: ReportsService) {}

  @Get('daily')
  @UseGuards(AuthGuard('jwt'))
  daily() { return this.svc.daily(); }

  @Get('revenue')
  @UseGuards(AuthGuard('jwt'))
  revenue() { return this.svc.revenue(); }

  @Get('bus-wise')
  @UseGuards(AuthGuard('jwt'))
  busWise() { return this.svc.busWise(); }

  @Get('summary')
  @UseGuards(AuthGuard('jwt'))
  summary() { return this.svc.summary(); }

  @Get('user-bookings')
  @UseGuards(AuthGuard('jwt'))
  userBookings() { return this.svc.userBookings(); }
}
