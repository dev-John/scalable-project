import { Injectable } from '@nestjs/common';
import { InjectRedis } from '@nestjs-modules/ioredis';

@Injectable()
export class CacheService {
  constructor(@InjectRedis() private readonly redis: any) {}

  async setStatus(processId: string, status: any) {
    await this.redis.set(
      `process:${processId}`,
      JSON.stringify(status),
      'EX',
      300,
    ); // 5 min TTL
  }

  async getStatus(processId: string): Promise<any> {
    const data = await this.redis.get(`process:${processId}`);
    return data ? JSON.parse(data) : { type: 'unknown' };
  }

  async completeStatus(processId: string) {
    await this.redis.set(
      `process:${processId}`,
      JSON.stringify({ type: 'complete' }),
      'EX',
      300,
    );
  }
}
