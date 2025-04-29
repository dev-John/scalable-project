import { Global, Module } from '@nestjs/common';
import { RedisModule as NestRedisModule } from '@nestjs-modules/ioredis';
import { CacheService } from './cache.service';

import * as dotenv from 'dotenv';

dotenv.config();

@Global()
@Module({
  imports: [
    NestRedisModule.forRoot({
      type: 'single',
      url:
        `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}` ||
        `redis://localhost:6379`,
      options: {
        password: process.env.REDIS_PASSWORD || 'localhost',
      },
    }),
  ],
  providers: [CacheService],
  exports: [CacheService],
})
export class RedisModule {}
