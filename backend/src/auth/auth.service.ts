import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { Admin } from '../admin/admin.entity';
import { RegisterDto, LoginDto, AdminLoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)  private readonly userRepo: Repository<User>,
    @InjectRepository(Admin) private readonly adminRepo: Repository<Admin>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const exists = await this.userRepo.findOne({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email already registered');

    const password_hash = await bcrypt.hash(dto.password, 10);
    const user = this.userRepo.create({ ...dto, password_hash });
    const saved = await this.userRepo.save(user);

    const { password_hash: _, ...result } = saved;
    return result;
  }

  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });
    if (!user || !(await bcrypt.compare(dto.password, user.password_hash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const token = this.jwtService.sign({ sub: user.user_id, role: 'user' });
    return { access_token: token, user_id: user.user_id, name: user.full_name, role: 'user' };
  }

  async adminLogin(dto: AdminLoginDto) {
    const admin = await this.adminRepo.findOne({ where: { username: dto.username } });
    if (!admin || !(await bcrypt.compare(dto.password, admin.password_hash))) {
      throw new UnauthorizedException('Invalid admin credentials');
    }
    const token = this.jwtService.sign({ sub: admin.admin_id, role: 'admin' });
    return { access_token: token, admin_id: admin.admin_id, name: admin.full_name, role: 'admin' };
  }
}
