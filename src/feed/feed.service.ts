import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { FEED_SELECT, getFeedSelectWithUserFilter } from './constants';
import { ProjectFeed, FormattedProjectFeed } from './types';

@Injectable()
export class FeedService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async getFeed(page: number, pageSize: number, userId?: string) {
    const cacheKey = `feed:page:${page}:size:${pageSize}`;

    if (!userId) {
      const cached = await this.redis.getJson<any>(cacheKey);
      if (cached) return cached;
    }
    
    const select = userId ? getFeedSelectWithUserFilter(userId) : FEED_SELECT;
    
    const skip = (page - 1) * pageSize;
    const [projects, total] = await Promise.all([
      this.prisma.project.findMany({
        skip,
        take: pageSize,
        orderBy: { created_at: 'desc' },
        select,
      }),
      this.prisma.project.count(),
    ]);

    const result = {
      total,
      page,
      page_size: pageSize,
      projects: projects.map((p) => this.formatProject(p, userId)),
    };

    if (!userId) {
      await this.redis.setJson(cacheKey, result, 60);
    }

    return result;
  }

  formatProject(project: ProjectFeed, userId?: string): FormattedProjectFeed {
    const isLiked = Boolean(userId && project.likes.length > 0);

    return {
      id: project.id,
      title: project.title,
      description: project.description,
      category: project.category,
      tags: project.tags,
      testing_slots: project.testing_slots,
      url: project.url,
      idea: project.idea,
      created_at: project.created_at,
      author: project.author,
      likes_count: project._count.likes,
      is_liked: isLiked,
      status_signed: project.status_signed,
      comments_count: project._count.comments,
    };
  }

  async getComments(projectId: string) {
    const comments = await this.prisma.comment.findMany({
      where: { project_id: projectId },
      orderBy: { created_at: 'asc' },
      include: { author: true },
    });
    return comments;
  }

  async toggleLike(projectId: string, userId: string) {
    const project = await this.prisma.project.findUnique({ 
      where: { id: projectId } 
    });
    if (!project) throw new NotFoundException('Project not found');

    const existing = await this.prisma.like.findUnique({
      where: { user_id_project_id: { user_id: userId, project_id: projectId } },
    });

    if (existing) {
      await this.prisma.like.delete({
        where: { user_id_project_id: { user_id: userId, project_id: projectId } },
      });
    } else {
      await this.prisma.like.create({ 
        data: { user_id: userId, project_id: projectId } 
      });
    }

    const likesCount = await this.prisma.like.count({ where: { project_id: projectId } });
    const isLiked = !existing;

    await this.redis.invalidate('like');

    return { project_id: projectId, likesCount, isLiked };
  }

  async addComment(projectId: string, userId: string, text: string) {
    const project = await this.prisma.project.findUnique({ 
      where: { id: projectId } 
    });
    if (!project) throw new NotFoundException('Project not found');

    const comment = await this.prisma.comment.create({
      data: { project_id: projectId, author_id: userId, text },
      include: { author: true },
    });

    await this.redis.invalidate('comment');

    return {
      comment: {
        id: comment.id,
        author: comment.author,
        text: comment.text,
        created_at: comment.created_at,
      },
    };
  }
}
