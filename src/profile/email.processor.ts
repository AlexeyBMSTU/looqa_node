import { Process, Processor } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';
import { MailService } from '../mail/mail.service';

// Bull processor обрабатывает задачи из очереди 'email'
// Это позволяет отправлять письма асинхронно, не блокируя HTTP-ответ
@Processor('email')
export class EmailProcessor {
  private readonly logger = new Logger(EmailProcessor.name);

  constructor(private readonly mail: MailService) {}

  @Process('verify-email')
  async handleVerifyEmail(job: Job<{ email: string; token: string }>) {
    this.logger.log(`Processing verify-email job #${job.id}`);
    await this.mail.sendVerifyEmail(job.data.email, job.data.token);
  }

  @Process('remove-email')
  async handleRemoveEmail(job: Job<{ email: string; token: string }>) {
    this.logger.log(`Processing remove-email job #${job.id}`);
    await this.mail.sendRemoveEmail(job.data.email, job.data.token);
  }

  @Process('reset-password')
  async handleResetPassword(job: Job<{ email: string; token: string }>) {
    this.logger.log(`Processing reset-password job #${job.id}`);
    await this.mail.sendResetPassword(job.data.email, job.data.token);
  }
}
