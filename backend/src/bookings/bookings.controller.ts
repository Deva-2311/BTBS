import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { BookingsService } from './bookings.service';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly svc: BookingsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Body() body: any) { return this.svc.create(body); }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  findAll() { return this.svc.findAll(); }

  @Get('user/:id')
  @UseGuards(AuthGuard('jwt'))
  findByUser(@Param('id') id: string) { return this.svc.findByUser(+id); }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  findOne(@Param('id') id: string) { return this.svc.findOne(+id); }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  cancel(@Param('id') id: string) { return this.svc.cancel(+id); }
}
