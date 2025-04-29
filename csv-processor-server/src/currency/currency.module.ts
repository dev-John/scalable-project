import { Module } from '@nestjs/common';
import { CurrencyService } from './currency.service';
import { Tokens } from './currency.tokens';

@Module({
  providers: [
    {
      provide: Tokens.OPERATIONS,
      useClass: CurrencyService,
    },
  ],
  exports: [
    {
      provide: Tokens.OPERATIONS,
      useClass: CurrencyService,
    },
  ],
})
export class CurrencyModule {}
