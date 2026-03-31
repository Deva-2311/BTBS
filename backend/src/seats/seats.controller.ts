import { Controller, Get, Param, Query } from '@nestjs/common';
import { SeatsService } from './seats.service';

@Controller('seats')
export class SeatsController {
  constructor(private readonly svc: SeatsService) {}
  @Get()         findAll()                                   { return this.svc.findAll(); }
  @Get('bus/:id') findByBus(@Param('id') busId: string)      { return this.svc.findByBus(+busId); }
}
