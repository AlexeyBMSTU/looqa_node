import { Inject, Injectable, Logger } from '@nestjs/common';
import { REDIS_CLIENT } from './redis.constants';
import Redis from 'ioredis';

// Все кэш-паттерны в одном месте
export const CACHE_KEYS = {
  feed: 'feed:page:*',
  publicProfile: (username?: string) =>
    username ? `public-profile:${username}:*` : 'public-profile:*',
  myProfile: (userId: string) => `profile:${userId}`,
  search: 'search:*',
} as const;

// Группы инвалидации по сущности
const INVALIDATION_GROUPS: Record<string, string[]> = {
  // Проект создан/удалён
  project: [CACHE_KEYS.feed, CACHE_KEYS.publicProfile(), CACHE_KEYS.search],
  // Лайк поставлен/снят
  like: [CACHE_KEYS.feed, CACHE_KEYS.publicProfile()],
  // Комментарий добавлен
  comment: [CACHE_KEYS.feed, CACHE_KEYS.publicProfile()],
  // Профиль обновлён
  profile: [CACHE_KEYS.publicProfile(), CACHE_KEYS.search],
};

@Injectable()
export class RedisService {
  private readonly logger = new Logger(RedisService.name);

  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

  async get(key: string): Promise<string | null> {
    return this.redis.get(key);
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (ttlSeconds) {
      await this.redis.setex(key, ttlSeconds, value);
    } else {
      await this.redis.set(key, value);
    }
  }

  async del(key: string): Promise<void> {
    await this.redis.del(key);
  }

  async getJson<T>(key: string): Promise<T | null> {
    const raw = await this.redis.get(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      this.logger.warn(`Failed to parse Redis value for key: ${key}`);
      return null;
    }
  }

  async setJson<T>(key: string, value: T, ttlSeconds?: number): Promise<void> {
    const serialized = JSON.stringify(value);
    await this.set(key, serialized, ttlSeconds);
  }

  async invalidatePattern(pattern: string): Promise<void> {
    const keys = await this.redis.keys(pattern);
    if (keys.length > 0) {
      await this.redis.del(...keys);
    }
  }

  /**
   * Инвалидирует все кэши связанные с сущностью.
   * Использовать вместо ручного вызова invalidatePattern.
   *
   * @example
   * await this.redis.invalidate('comment');
   * await this.redis.invalidate('profile', userId);
   */
  async invalidate(entity: keyof typeof INVALIDATION_GROUPS, specificKey?: string): Promise<void> {
    const patterns = INVALIDATION_GROUPS[entity];
    if (!patterns) {
      this.logger.warn(`Unknown cache entity: ${entity}`);
      return;
    }

    // Если передан specificKey — инвалидируем только его (например profile:userId)
    const targets = specificKey ? [specificKey] : patterns;
    await Promise.all(targets.map(p => this.invalidatePattern(p)));
  }
}
