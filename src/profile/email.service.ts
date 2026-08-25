import {
  Injectable, ConflictException, BadRequestException,
} from '@nestjs/common';
import { randomBytes } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { MailService } from '../mail/mail.service';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class EmailService {
  constructor(
    private prisma: PrismaService,
    private mail: MailService,
    private configService: ConfigService,
    @InjectQueue('email') private emailQueue: Queue,
  ) {}

  async setEmail(user_id: string, email: string) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing && existing.id !== user_id) {
      throw new ConflictException('Email already taken');
    }

    await this.prisma.user.update({
      where: { id: user_id },
      data: { email, email_verified: false },
    });

    return { message: 'email updated successfully' };
  }

  async sendVerification(user_id: string, email: string) {
    const token = randomBytes(32).toString('hex');
    const expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

    await this.prisma.emailToken.create({
      data: { user_id, token, type: 'verify_email', new_email: email, expires_at },
    });

    // Отправляем через очередь Bull
    await this.emailQueue.add('verify-email', { email, token }, {
      attempts: 3,
      backoff: { type: 'exponential', delay: 2000 },
    });

    return { message: 'verification email sent' };
  }

  async confirmEmail(token: string): Promise<{ user_id: string; email: string }> {
    const record = await this.prisma.emailToken.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!record || record.type !== 'verify_email' || record.used_at || record.expires_at < new Date()) {
      throw new BadRequestException('Invalid or expired token');
    }

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: record.user_id },
        data: { email_verified: true },
      }),
      this.prisma.emailToken.update({
        where: { id: record.id },
        data: { used_at: new Date() },
      }),
    ]);

    return { user_id: record.user_id, email: record.new_email || record.user.email || '' };
  }

  async requestRemoveEmail(user_id: string) {
    const user = await this.prisma.user.findUnique({ where: { id: user_id } });
    if (!user?.email) throw new BadRequestException('No email to remove');

    const token = randomBytes(32).toString('hex');
    const expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await this.prisma.emailToken.create({
      data: { user_id, token, type: 'remove_email', expires_at },
    });

    await this.emailQueue.add('remove-email', { email: user.email, token }, {
      attempts: 3,
      backoff: { type: 'exponential', delay: 2000 },
    });

    return { message: 'confirmation email sent' };
  }

  async confirmRemoveEmail(token: string): Promise<{ user_id: string }> {
    const record = await this.prisma.emailToken.findUnique({
      where: { token },
    });

    if (!record || record.type !== 'remove_email' || record.used_at || record.expires_at < new Date()) {
      throw new BadRequestException('Invalid or expired token');
    }

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: record.user_id },
        data: { email: null, email_verified: false },
      }),
      this.prisma.emailToken.update({
        where: { id: record.id },
        data: { used_at: new Date() },
      }),
    ]);

    return { user_id: record.user_id };
  }
}
