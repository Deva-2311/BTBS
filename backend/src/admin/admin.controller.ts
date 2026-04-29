import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AdminService } from './admin.service';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('admin')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('admin')
export class AdminController {
  constructor(private readonly svc: AdminService) {}

  @Get('stats')
  getStats() {
    return this.svc.getDashboardStats();
  }

  @Get('users')
  findAll() { 
    return this.svc.findAll(); 
  }
}
