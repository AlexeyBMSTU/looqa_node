import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { generateAvatarColor, generateAvatarInitials } from '../common/helpers/avatar.helper';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async checkUsername(username: string): Promise<{ available: boolean; suggestions: string[] }> {
    const existing = await this.prisma.user.findUnique({
      where: { username },
    });

    if (!existing) {
      return { available: true, suggestions: [] };
    }

    const suggestions = await this.generateSuggestions(username);
    return { available: false, suggestions };
  }

  private async generateSuggestions(username: string): Promise<string[]> {
    const candidates: string[] = [
      `${username}1`,
      `${username}2`,
      `${username}_`,
      `${username}123`,
      `${username}x`,
    ];

    const taken = await this.prisma.user.findMany({
      where: { username: { in: candidates } },
      select: { username: true },
    });

    const takenSet = new Set(taken.map(u => u.username));
    return candidates.filter(c => !takenSet.has(c)).slice(0, 3);
  }

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });
    if (existing) {
      throw new ConflictException('Username already taken');
    }

    const password_hash = await bcrypt.hash(dto.password, 12);
    const avatar_initials = generateAvatarInitials(dto.username);
    const avatar_color = generateAvatarColor(dto.username);

    const user = await this.prisma.user.create({
      data: {
        username: dto.username,
        password_hash,
        role: dto.role,
        avatar_initials,
        avatar_color,
        display_name: dto.username,
      },
    });

    const token = this.signToken(user);
    return { token, message: 'registered successfully' };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await bcrypt.compare(dto.password, user.password_hash);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.signToken(user);
    return { token, message: 'login successful' };
  }

  private signToken(user: { id: string; username: string; role: string }) {
    const payload: JwtPayload = {
      sub: user.id,
      username: user.username,
      role: user.role as JwtPayload['role'],
    };
    return this.jwtService.sign(payload);
  }
}
