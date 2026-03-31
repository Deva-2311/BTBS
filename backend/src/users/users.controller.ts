import { Controller, Get, Put, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly svc: UsersService) {}

  @Get('profile')
  @UseGuards(AuthGuard('jwt'))
  getProfile(@Request() req: any) { return this.svc.findOne(req.user.userId); }

  @Put('profile')
  @UseGuards(AuthGuard('jwt'))
  updateProfile(@Request() req: any, @Body() body: any) { return this.svc.update(req.user.userId, body); }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  findAll() { return this.svc.findAll(); }
}
