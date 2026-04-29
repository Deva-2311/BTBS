import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly svc: BookingsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Body() dto: CreateBookingDto, @Request() req) {
    return this.svc.create(dto, req.user.userId);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  findAll() { 
    return this.svc.findAll(); 
  }

  @Get('user/:id')
  @UseGuards(AuthGuard('jwt'))
  findByUser(@Param('id') id: string, @Request() req) { 
      // Ownership check: User can only see their own bookings unless admin
      if (req.user.role !== 'admin' && req.user.userId !== +id) {
          throw new ForbiddenException('You can only access your own bookings');
      }
      return this.svc.findByUser(+id); 
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  async findOne(@Param('id') id: string, @Request() req) { 
      const booking = await this.svc.findOne(+id);
      if (!booking) return null;

      // Ownership check
      if (req.user.role !== 'admin' && booking.user_id !== req.user.userId) {
          throw new ForbiddenException('Access denied to this booking');
      }
      return booking;
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  cancel(@Param('id') id: string, @Request() req) { 
    return this.svc.cancel(+id, req.user); 
  }
}
