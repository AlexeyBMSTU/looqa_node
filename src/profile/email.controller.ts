import {
  Controller, Post, Get, Delete, Body, Query, UseGuards, Res,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { EmailService } from './email.service';
import { SetEmailDto } from './dto/set-email.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { ProfileGateway } from './profile.gateway';

@ApiTags('profile')
@Controller('profile/email')
export class EmailController {
  constructor(
    private readonly emailService: EmailService,
    private readonly gateway: ProfileGateway,
    private readonly configService: ConfigService,
  ) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Set email' })
  async setEmail(@CurrentUser() user: JwtPayload, @Body() dto: SetEmailDto) {
    return this.emailService.setEmail(user.sub, dto.email);
  }

  @Post('verify')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Send verification email' })
  async sendVerification(@CurrentUser() user: JwtPayload, @Body() dto: SetEmailDto) {
    return this.emailService.sendVerification(user.sub, dto.email);
  }

  @Get('confirm')
  @ApiOperation({ summary: 'Confirm email by token' })
  async confirmEmail(@Query('token') token: string, @Res() res: Response) {
    const frontendUrl = this.configService.get('FRONTEND_URL', 'http://localhost:5173');
    try {
      const { user_id, email } = await this.emailService.confirmEmail(token);
      this.gateway.notifyEmailVerified(user_id, email);
      return res.redirect(`${frontendUrl}/profile/?emailVerified=true`);
    } catch {
      return res.redirect(`${frontendUrl}/profile/?emailError=invalid_token`);
    }
  }

  @Delete()
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Request email removal' })
  async requestRemove(@CurrentUser() user: JwtPayload) {
    return this.emailService.requestRemoveEmail(user.sub);
  }

  @Get('remove-confirm')
  @ApiOperation({ summary: 'Confirm email removal by token' })
  async confirmRemove(@Query('token') token: string, @Res() res: Response) {
    const frontendUrl = this.configService.get('FRONTEND_URL', 'http://localhost:5173');
    try {
      const { user_id } = await this.emailService.confirmRemoveEmail(token);
      this.gateway.notifyEmailRemoved(user_id);
      return res.redirect(`${frontendUrl}/profile/?emailRemoved=true`);
    } catch {
      return res.redirect(`${frontendUrl}/profile/?emailError=invalid_token`);
    }
  }
}
