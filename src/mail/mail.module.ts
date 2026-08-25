import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MailService } from './mail.service';
import { MAILER } from './mail.constants';
import * as nodemailer from 'nodemailer';

@Module({
  providers: [
    {
      provide: MAILER,
      useFactory: (configService: ConfigService) => {
        return nodemailer.createTransport({
          host: configService.get('SMTP_HOST', 'localhost'),
          port: configService.get<number>('SMTP_PORT', 1025),
          auth: configService.get('SMTP_USER')
            ? {
                user: configService.get('SMTP_USER'),
                pass: configService.get('SMTP_PASSWORD'),
              }
            : undefined,
        });
      },
      inject: [ConfigService],
    },
    MailService,
  ],
  exports: [MailService],
})
export class MailModule {}
