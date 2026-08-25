import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

const PROFILE_CACHE_TTL = 300; // 5 минут

@Injectable()
export class ProfileService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  private cacheKey(user_id: string) {
    return `profile:${user_id}`;
  }

  async getMyProfile(user_id: string) {
    const cached = await this.redis.getJson<any>(this.cacheKey(user_id));
    if (cached) return cached;

    const user = await this.prisma.user.findUnique({
      where: { id: user_id },
      include: {
        projects: {
          orderBy: { created_at: 'desc' },
          include: { _count: { select: { likes: true, comments: true } } },
        },
        applications: {
          orderBy: { applied_at: 'desc' },
          include: { project: { include: { author: true } } },
        },
      },
    });

    if (!user) throw new NotFoundException('User not found');

    const result = this.formatMyProfile(user);
    await this.redis.setJson(this.cacheKey(user_id), result, PROFILE_CACHE_TTL);
    return result;
  }

  async updateProfile(user_id: string, dto: UpdateProfileDto) {
    const user = await this.prisma.user.update({
      where: { id: user_id },
      data: {
        ...(dto.displayName !== undefined && { displayName: dto.displayName }),
        ...(dto.bio !== undefined && { bio: dto.bio }),
        ...(dto.avatarColor !== undefined && { avatarColor: dto.avatarColor }),
        ...(dto.avatarUrl !== undefined && { avatarUrl: dto.avatarUrl }),
      },
    });

    // Инвалидируем кэш профиля и публичных страниц
    await this.redis.invalidate('profile', this.cacheKey(user_id));
    await this.redis.invalidate('profile');

    return { profile: this.formatUserPublic(user) };
  }

  async getPublicProfile(username: string, currentUserId?: string) {
    const cacheKey = `public-profile:${username}:${currentUserId ?? 'anon'}`;
    const cached = await this.redis.getJson<any>(cacheKey);
    if (cached) return cached;

    const user = await this.prisma.user.findUnique({
      where: { username },
      include: {
        projects: {
          orderBy: { created_at: 'desc' },
          include: {
            author: true,
            _count: { select: { likes: true, comments: true } },
            ...(currentUserId && {
              likes: { where: { user_id: currentUserId } },
              applications: { where: { applicant_id: currentUserId } },
            }),
          },
        },
        applications: {
          where: { status: 'accepted' },
        },
        _count: { select: { applications: true } },
      },
    });

    if (!user) throw new NotFoundException('User not found');

    const result = {
      profile: this.formatUserPublic(user),
      projects: user.role === 'owner'
        ? user.projects.map(p => this.formatPublicProject(p, currentUserId))
        : [],
      stats: user.role === 'qa'
        ? { totalApplications: user._count.applications, acceptedApplications: user.applications.length }
        : { totalApplications: 0, acceptedApplications: 0 },
    };

    await this.redis.setJson(cacheKey, result, PROFILE_CACHE_TTL);
    return result;
  }

  private formatMyProfile(user: any) {
    return {
      profile: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        bio: user.bio,
        email: user.email,
        emailVerified: user.emailVerified,
        avatarInitials: user.avatarInitials,
        avatarColor: user.avatarColor,
        avatarUrl: user.avatarUrl,
        role: user.role,
        created_at: user.created_at,
      },
      projects: user.projects.map(this.formatPublicProject),
      applications: user.applications.map((a: any) => ({
        id: a.id,
        projectId: a.projectId,
        projectTitle: a.project.title,
        projectCategory: a.project.category,
        authorUsername: a.project.author.username,
        experience: a.experience,
        comment: a.comment,
        status: a.status,
        applied_at: a.applied_at,
      })),
    };
  }

  private formatUserPublic(user: any) {
    return {
      id: user.id,
      username: user.username,
      displayName: user.displayName,
      bio: user.bio,
      avatarInitials: user.avatarInitials,
      avatarColor: user.avatarColor,
      avatarUrl: user.avatarUrl,
      role: user.role,
      created_at: user.created_at,
    };
  }

  private formatPublicProject(p: any, currentUserId?: string) {
    const myApp = currentUserId && p.applications?.length > 0 ? p.applications[0] : null;
    const isLiked = currentUserId && p.likes?.length > 0;
    return {
      id: p.id,
      title: p.title,
      description: p.description,
      category: p.category,
      tags: p.tags,
      testingSlots: p.testingSlots ?? 0,
      created_at: p.created_at,
      likesCount: p._count?.likes ?? 0,
      commentsCount: p._count?.comments ?? 0,
      isLiked: !!isLiked,
      myApplicationStatus: myApp ? myApp.status : null,
      comments: [],
      author: p.author ? {
        id: p.author.id,
        username: p.author.username,
        displayName: p.author.displayName,
        avatarInitials: p.author.avatarInitials,
        avatarColor: p.author.avatarColor,
        avatarUrl: p.author.avatarUrl,
      } : null,
    };
  }
}
