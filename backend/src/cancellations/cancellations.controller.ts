import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CancellationsService } from './cancellations.service';

@Controller('cancellations')
export class CancellationsController {
  constructor(private readonly svc: CancellationsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  cancel(@Body() body: any) { return this.svc.cancel(body); }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  findAll() { return this.svc.findAll(); }
}
