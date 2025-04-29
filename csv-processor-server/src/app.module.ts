import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { ProductModule } from './product/product.module';
import { DatabaseModule } from './database/database.module';
import { CurrencyModule } from './currency/currency.module';
import { CacheModule } from '@nestjs/cache-manager';
import { SseModule } from './sse/sse.module';
import { RedisModule } from './redis/redis.module';
import * as dotenv from 'dotenv';

dotenv.config();

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: Number(process.env.REDIS_PORT) || 6379,
        password: process.env.REDIS_PASSWORD || 'localhost',
      },
    }),
    CacheModule.register({
      isGlobal: true,
    }),
    DatabaseModule,
    ProductModule,
    CurrencyModule,
    SseModule,
    RedisModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
