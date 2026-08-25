import {
  Injectable, BadRequestException, UnauthorizedException, NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class PasswordService {
  constructor(
    private prisma: PrismaService,
    @InjectQueue('email') private emailQueue: Queue,
  ) {}

  async changePassword(user_id: string, currentPassword: string, newPassword: string) {
    const user = await this.prisma.user.findUnique({ where: { id: user_id } });
    if (!user) throw new NotFoundException('User not found');

    const isValid = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isValid) throw new UnauthorizedException('Current password is incorrect');

    const hash = await bcrypt.hash(newPassword, 12);
    await this.prisma.user.update({
      where: { id: user_id },
      data: { password_hash: hash },
    });

    return { message: 'password updated successfully' };
  }

  async forgotPassword(email: string) {
    // Всегда 200, не раскрываем есть ли email
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) return { message: 'if email exists, reset link was sent' };

    const token = randomBytes(32).toString('hex');
    const expires_at = new Date(Date.now() + 60 * 60 * 1000); // 1h

    await this.prisma.emailToken.create({
      data: { user_id: user.id, token, type: 'reset_password', expires_at },
    });

    await this.emailQueue.add('reset-password', { email, token }, {
      attempts: 3,
      backoff: { type: 'exponential', delay: 2000 },
    });

    return { message: 'if email exists, reset link was sent' };
  }

  async resetPassword(token: string, newPassword: string) {
    const record = await this.prisma.emailToken.findUnique({ where: { token } });

    if (!record || record.type !== 'reset_password' || record.used_at || record.expires_at < new Date()) {
      throw new BadRequestException('Invalid or expired token');
    }

    const hash = await bcrypt.hash(newPassword, 12);
    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: record.user_id },
        data: { password_hash: hash },
      }),
      this.prisma.emailToken.update({
        where: { id: record.id },
        data: { used_at: new Date() },
      }),
    ]);

    return { message: 'password reset successfully' };
  }
}
