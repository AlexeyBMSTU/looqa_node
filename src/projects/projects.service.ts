import {
  Injectable, NotFoundException, ForbiddenException, ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { FeedService } from '../feed/feed.service';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { FEED_SELECT, getFeedSelectWithUserFilter } from '../feed/constants';

@Injectable()
export class ProjectsService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
    private feedService: FeedService,
  ) {}

  async createProject(dto: CreateProjectDto, user: JwtPayload) {
    if (user.role !== 'owner') {
      throw new ForbiddenException('Only owners can create projects');
    }

    const project = await this.prisma.project.create({
      data: {
        author_id: user.sub,
        title: dto.title,
        description: dto.description,
        category: dto.category,
        tags: dto.tags ?? [],
        testing_slots: dto.testingSlots ?? 5,
        url: dto.url,
        idea: dto.idea,
        attachments: dto.attachments
          ? { createMany: { data: dto.attachments } }
          : undefined,
      },
      select: {
        ...FEED_SELECT,
        attachments: true,
        comments: { include: { author: true } },
        reviews: { include: { author: true } },
      },
    });

    await this.redis.invalidate('project');

    return this.feedService.formatProject(project, user.sub);
  }
  
  async getProject(id: string, user_id?: string) {
    const select = user_id ? getFeedSelectWithUserFilter(user_id) : FEED_SELECT;

    const project = await this.prisma.project.findUnique({
      where: { id },
      select: {
        ...select,
        attachments: true,
        comments: { include: { author: true } },
        reviews: { include: { author: true } },
        ...(user_id && { applications: { where: { applicant_id: user_id } } }),
      },
    });

    if (!project) throw new NotFoundException('Project not found');
    return this.feedService.formatProject(project, user_id);
  }

  async applyToProject(project_id: string, user: JwtPayload, experience: string, comment: string) {
    if (user.role !== 'qa') throw new ForbiddenException('Only QA can apply');

    const project = await this.prisma.project.findUnique({ where: { id: project_id } });
    if (!project) throw new NotFoundException('Project not found');

    if (project.author_id === user.sub) {
      throw new ForbiddenException('Cannot apply to your own project');
    }

    try {
      const application = await this.prisma.application.create({
        data: { project_id, applicant_id: user.sub, experience: experience as 'none' | 'some' | 'expert', comment, status: 'pending' },
        include: { applicant: true },
      });

      const updatedProject = await this.prisma.project.update({
        where: { id: project_id },
        data: { status_signed: 'pending' },
        select: { status_signed: true },
      });

      await this.redis.invalidate('feed');
      await this.redis.invalidate('project');

      return {
        id: application.id,
        project_id: application.project_id,
        applicant: application.applicant,
        experience: application.experience,
        comment: application.comment,
        status: application.status,
        applied_at: application.applied_at,
        project_is_signed: true,
      };
    } catch (e: any) {
      if (e.code === 'P2002') {
        // Инвалидируем кэш в любом случае
        await this.redis.invalidate('feed');
        await this.redis.invalidate('project');
        throw new ConflictException('Already applied');
      }
      throw e;
    }
  }

  async getMyApplication(project_id: string, userId: string) {
    const app = await this.prisma.application.findUnique({
      where: { project_id_applicant_id: { project_id, applicant_id: userId } },
      include: { applicant: true },
    });

    if (!app) throw new NotFoundException('Application not found');
    return app;
  }

  async getApplications(project_id: string, userId: string) {
    const project = await this.prisma.project.findUnique({ where: { id: project_id } });
    if (!project) throw new NotFoundException('Project not found');
    if (project.author_id !== userId) throw new ForbiddenException('Not your project');

    return this.prisma.application.findMany({
      where: { project_id },
      include: { applicant: true },
      orderBy: { applied_at: 'desc' },
    });
  }

  async updateApplicationStatus(project_id: string, applicationId: string, userId: string, status: string) {
    const project = await this.prisma.project.findUnique({ where: { id: project_id } });
    if (!project) throw new NotFoundException('Project not found');
    if (project.author_id !== userId) throw new ForbiddenException('Not your project');

    const app = await this.prisma.application.update({
      where: { id: applicationId },
      data: { status: status as 'pending' | 'accepted' | 'rejected' },
      include: { applicant: true },
    });
    return app;
  }

  async addReview(project_id: string, user: JwtPayload, rating: number, text: string) {
    const application = await this.prisma.application.findUnique({
      where: { project_id_applicant_id: { project_id, applicant_id: user.sub } },
    });

    if (!application || application.status !== 'accepted') {
      throw new ForbiddenException('Only accepted applicants can leave reviews');
    }

    const review = await this.prisma.review.create({
      data: { project_id, author_id: user.sub, rating, text },
      include: { author: true },
    });

    return {
      id: review.id,
      author: review.author,
      rating: review.rating,
      text: review.text,
      createdAt: review.created_at,
    };
  }
}
