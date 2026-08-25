import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class SearchService {
  private readonly logger = new Logger(SearchService.name);

  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async search(q: string) {
    const normalizedQuery = q.trim();

    if (normalizedQuery.length < 2) {
      throw new BadRequestException('Query must be at least 2 characters');
    }

    const cacheKey = `search:${normalizedQuery.toLowerCase()}`;

    try {
      const cached = await this.redis.getJson<any>(cacheKey);
      if (cached) return cached;
    } catch (error) {
      this.logger.warn(
        `Failed to read search cache for query "${normalizedQuery}": ${error instanceof Error ? error.message : String(error)}`,
      );
    }

    try {
      const [projects, users] = await Promise.all([
        this.prisma.project.findMany({
          where: {
            OR: [
              { title: { contains: normalizedQuery, mode: 'insensitive' } },
              { description: { contains: normalizedQuery, mode: 'insensitive' } },
              { category: { contains: normalizedQuery, mode: 'insensitive' } },
            ],
          },
          take: 5,
          include: { author: true },
        }),
        this.prisma.user.findMany({
          where: {
            OR: [
              { username: { contains: normalizedQuery, mode: 'insensitive' } },
              { display_name: { contains: normalizedQuery, mode: 'insensitive' } },
            ],
          },
          take: 5,
        }),
      ]);

      const result = {
        projects: projects.map((p) => ({
          id: p.id,
          title: p.title,
          description: p.description,
          category: p.category,
          author: p.author,
        })),
        users,
      };

      try {
        await this.redis.setJson(cacheKey, result, 30);
      } catch (error) {
        this.logger.warn(
          `Failed to write search cache for query "${normalizedQuery}": ${error instanceof Error ? error.message : String(error)}`,
        );
      }

      return result;
    } catch (error) {
      this.logger.error(
        `Search failed for query "${normalizedQuery}": ${error instanceof Error ? error.message : String(error)}`,
      );
      throw error;
    }
  }
}
