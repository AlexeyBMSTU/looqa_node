import {
  Controller, Get, Post, Patch, Param, Body, UseGuards, HttpCode, HttpStatus,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { IsString, IsEnum, IsInt, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { OptionalJwtGuard } from '../common/guards/optional-jwt.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';

class ApplyDto {
  @ApiProperty({ enum: ['none', 'some', 'expert'] })
  @IsEnum(['none', 'some', 'expert']) experience: string;
  @ApiProperty() @IsString() comment: string;
}

class UpdateApplicationDto {
  @ApiProperty({ enum: ['pending', 'accepted', 'rejected'] })
  @IsEnum(['pending', 'accepted', 'rejected']) status: string;
}

class AddReviewDto {
  @ApiProperty({ minimum: 1, maximum: 5 })
  @IsInt() @Min(1) @Max(5) rating: number;
  @ApiProperty() @IsString() text: string;
}

@ApiTags('projects')
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Create project' })
  async createProject(@Body() dto: CreateProjectDto, @CurrentUser() user: JwtPayload) {
    return this.projectsService.createProject(dto, user);
  }

  @Get(':id')
  @UseGuards(OptionalJwtGuard)
  @ApiOperation({ summary: 'Get project details' })
  async getProject(@Param('id') id: string, @CurrentUser() user?: JwtPayload) {
    return this.projectsService.getProject(id, user?.sub);
  }

  @Post(':projectId/apply')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Apply to project' })
  async apply(
    @Param('projectId') projectId: string,
    @CurrentUser() user: JwtPayload,
    @Body() dto: ApplyDto,
  ) {
    return this.projectsService.applyToProject(projectId, user, dto.experience, dto.comment);
  }

  @Get(':projectId/my-application')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Get my application' })
  async getMyApplication(@Param('projectId') projectId: string, @CurrentUser() user: JwtPayload) {
    return this.projectsService.getMyApplication(projectId, user.sub);
  }

  @Get(':projectId/applications')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Get all applications (owner only)' })
  async getApplications(@Param('projectId') projectId: string, @CurrentUser() user: JwtPayload) {
    return this.projectsService.getApplications(projectId, user.sub);
  }

  @Patch(':projectId/applications/:applicationId')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Update application status' })
  async updateApplication(
    @Param('projectId') projectId: string,
    @Param('applicationId') applicationId: string,
    @CurrentUser() user: JwtPayload,
    @Body() dto: UpdateApplicationDto,
  ) {
    return this.projectsService.updateApplicationStatus(projectId, applicationId, user.sub, dto.status);
  }

  @Post(':projectId/reviews')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add review (accepted applicants only)' })
  async addReview(
    @Param('projectId') projectId: string,
    @CurrentUser() user: JwtPayload,
    @Body() dto: AddReviewDto,
  ) {
    return this.projectsService.addReview(projectId, user, dto.rating, dto.text);
  }
}
