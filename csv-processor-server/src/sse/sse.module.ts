import { Global, Module } from '@nestjs/common';
import { SseController } from './sse.controller';

@Global()
@Module({
  controllers: [SseController],
  providers: [],
  exports: [],
})
export class SseModule {}
