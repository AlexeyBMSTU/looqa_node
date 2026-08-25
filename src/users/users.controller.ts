import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { OptionalJwtGuard } from '../common/guards/optional-jwt.guard';
import { ProfileService } from '../profile/profile.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly profileService: ProfileService) {}

  @Get(':username')
  @UseGuards(OptionalJwtGuard)
  @ApiOperation({ summary: 'Get public user profile' })
  async getPublicProfile(
    @Param('username') username: string,
    @CurrentUser() currentUser?: JwtPayload,
  ) {
    return this.profileService.getPublicProfile(username, currentUser?.sub);
  }
}
