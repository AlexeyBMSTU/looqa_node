import {
  Controller, Get, Post, Query, Param, Body, UseGuards, HttpCode, HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { FeedService } from './feed.service';
import { OptionalJwtGuard } from '../common/guards/optional-jwt.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

class AddCommentDto {
  @ApiProperty() @IsString() @MinLength(1) text: string;
}

@ApiTags('feed')
@Controller('feed')
export class FeedController {
  constructor(
    private readonly feedService: FeedService,
  ) {}

  @Get()
  @UseGuards(OptionalJwtGuard)
  @ApiOperation({ summary: 'Get paginated feed' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'page_size', required: false, type: Number })
  async getFeed(
    @Query('page') page = 1,
    @Query('page_size') pageSize = 20,
    @CurrentUser() user?: JwtPayload,
  ) {
    const p = Math.max(1, Number(page));
    const ps = Math.min(100, Math.max(1, Number(pageSize)));
    return this.feedService.getFeed(p, ps, user?.sub);
  }

  @Get(':project_id/comments')
  @UseGuards(OptionalJwtGuard)
  @ApiOperation({ summary: 'Get project comments' })
  async getComments(@Param('project_id') project_id: string) {
    return this.feedService.getComments(project_id);
  }

  @Post(':project_id/like')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Toggle like' })
  async toggleLike(@Param('project_id') project_id: string, @CurrentUser() user: JwtPayload) {
    return this.feedService.toggleLike(project_id, user.sub);
  }

  @Post(':project_id/comments')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Add comment' })
  async addComment(
    @Param('project_id') project_id: string,
    @CurrentUser() user: JwtPayload,
    @Body() dto: AddCommentDto,
  ) {
    return this.feedService.addComment(project_id, user.sub, dto.text);
  }
}
