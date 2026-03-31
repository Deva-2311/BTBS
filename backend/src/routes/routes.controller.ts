import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { RoutesService } from './routes.service';

@Controller('routes')
export class RoutesController {
  constructor(private readonly svc: RoutesService) {}
  @Get()         findAll()                               { return this.svc.findAll(); }
  @Get(':id')    findOne(@Param('id') id: string)        { return this.svc.findOne(+id); }
  @Post()        create(@Body() body: any)               { return this.svc.create(body); }
  @Put(':id')    update(@Param('id') id: string, @Body() body: any) { return this.svc.update(+id, body); }
  @Delete(':id') remove(@Param('id') id: string)        { return this.svc.remove(+id); }
}
