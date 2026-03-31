import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { SchedulesService } from './schedules.service';

@Controller('schedules')
export class SchedulesController {
  constructor(private readonly svc: SchedulesService) {}

  @Get()
  findAll(@Query('source') source: string, @Query('destination') dest: string, @Query('date') date: string) {
    if (source && dest && date) return this.svc.search(source, dest, date);
    return this.svc.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.svc.findOne(+id); }

  @Post()
  create(@Body() body: any) { return this.svc.create(body); }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) { return this.svc.update(+id, body); }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.svc.remove(+id); }
}
