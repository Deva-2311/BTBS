import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { BusesService } from './buses.service';

@Controller('buses')
export class BusesController {
  constructor(private readonly svc: BusesService) {}

  @Get()
  findAll() { return this.svc.findAll(); }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.svc.findOne(+id); }

  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Body() body: any) { return this.svc.create(body); }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  update(@Param('id') id: string, @Body() body: any) { return this.svc.update(+id, body); }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  remove(@Param('id') id: string) { return this.svc.remove(+id); }
}
