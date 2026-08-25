import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MAILER } from './mail.constants';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(
    @Inject(MAILER) private readonly transporter: nodemailer.Transporter,
    private readonly configService: ConfigService,
  ) {}

  async sendVerifyEmail(to: string, token: string) {
    const frontendUrl = this.configService.get('FRONTEND_URL', 'http://localhost:5173');
    const confirmUrl = `${frontendUrl}/api/profile/email/confirm/?token=${token}`;
    await this.send(to, 'Подтвердите email', `<p>Для подтверждения email перейдите по ссылке: <a href="${confirmUrl}">${confirmUrl}</a></p>`);
  }

  async sendRemoveEmail(to: string, token: string) {
    const frontendUrl = this.configService.get('FRONTEND_URL', 'http://localhost:5173');
    const confirmUrl = `${frontendUrl}/api/profile/email/remove-confirm/?token=${token}`;
    await this.send(to, 'Подтверждение удаления email', `<p>Для удаления email перейдите по ссылке: <a href="${confirmUrl}">${confirmUrl}</a></p>`);
  }

  async sendResetPassword(to: string, token: string) {
    const frontendUrl = this.configService.get('FRONTEND_URL', 'http://localhost:5173');
    const resetUrl = `${frontendUrl}/reset-password?token=${token}`;
    await this.send(to, 'Сброс пароля', `<p>Для сброса пароля перейдите по ссылке: <a href="${resetUrl}">${resetUrl}</a></p>`);
  }

  private async send(to: string, subject: string, html: string) {
    const from = this.configService.get('MAIL_FROM', 'noreply@looqa.dev');
    try {
      await this.transporter.sendMail({ from, to, subject, html });
      this.logger.log(`Email sent to ${to}: ${subject}`);
    } catch (err) {
      this.logger.error(`Failed to send email to ${to}`, err);
      throw err;
    }
  }
}
