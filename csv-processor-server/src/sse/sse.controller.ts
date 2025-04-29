import { Controller, Param, Sse } from '@nestjs/common';
import { Observable, interval, map, mergeAll } from 'rxjs';
import { CacheService } from '../redis/cache.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Events')
@Controller('events')
export class SseController {
  constructor(private readonly cacheService: CacheService) {}

  @Sse(':processId')
  sse(@Param('processId') processId: string): Observable<any> {
    return interval(500).pipe(
      map(async () => {
        const status = await this.cacheService.getStatus(processId);
        return { data: status };
      }),
      mergeAll(),
    );
  }
}
