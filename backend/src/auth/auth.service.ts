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
    const emailExists = await this.userRepo.findOne({ where: { email: dto.email } });
    if (emailExists) throw new ConflictException('Email already registered');

    const phoneExists = await this.userRepo.findOne({ where: { phone: dto.phone } });
    if (phoneExists) throw new ConflictException('Phone number already registered');

    const password_hash = await bcrypt.hash(dto.password, 10);
    const { password, ...userData } = dto;
    const user = this.userRepo.create({ ...userData, password_hash });

    try {
      const saved = await this.userRepo.save(user);
      const { password_hash: _, ...result } = saved;
      return result;
    } catch (err) {
      if (err.code === '23505') {
        throw new ConflictException('A user with this email or phone already exists');
      }
      throw err;
    }
  }

  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });
    if (!user || !(await bcrypt.compare(dto.password, user.password_hash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const token = this.jwtService.sign({ sub: user.user_id, email: user.email, role: 'user' });
    return { access_token: token, user_id: user.user_id, name: user.full_name, role: 'user', email: user.email };
  }

  async adminLogin(dto: AdminLoginDto) {
    const admin = await this.adminRepo.findOne({ where: { username: dto.username } });
    if (!admin || !(await bcrypt.compare(dto.password, admin.password_hash))) {
      throw new UnauthorizedException('Invalid admin credentials');
    }
    const token = this.jwtService.sign({ sub: admin.admin_id, email: admin.username, role: 'admin' });
    return { access_token: token, admin_id: admin.admin_id, name: admin.full_name, role: 'admin', email: admin.username };
  }
}
