import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CancellationsService } from './cancellations.service';
import { CreateCancellationDto } from './dto/create-cancellation.dto';

@Controller('cancellations')
export class CancellationsController {
  constructor(private readonly svc: CancellationsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  cancel(@Body() dto: CreateCancellationDto, @Request() req) {
    return this.svc.cancel(dto, req.user);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  findAll() { return this.svc.findAll(); }
}
