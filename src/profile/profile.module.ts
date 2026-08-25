import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { EmailController } from './email.controller';
import { EmailService } from './email.service';
import { EmailProcessor } from './email.processor';
import { PasswordController } from './password.controller';
import { PasswordService } from './password.service';
import { ProfileGateway } from './profile.gateway';
import { MailModule } from '../mail/mail.module';

@Module({
  imports: [
    BullModule.registerQueue({ name: 'email' }),
    MailModule,
  ],
  controllers: [ProfileController, EmailController, PasswordController],
  providers: [ProfileService, EmailService, EmailProcessor, PasswordService, ProfileGateway],
  exports: [ProfileService],
})
export class ProfileModule {}
