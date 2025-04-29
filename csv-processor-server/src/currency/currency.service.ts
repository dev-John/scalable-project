import axios from 'axios';
import { Cache, CACHE_MANAGER, CacheInterceptor } from '@nestjs/cache-manager';
import { Inject, Injectable, Logger, UseInterceptors } from '@nestjs/common';
import { CacheKeysEnum, CacheKeysTTLEnum } from '../shared/cache.enum';
import { CurrencyRates } from './types/currency-rates.types';

@Injectable()
@UseInterceptors(CacheInterceptor)
export class CurrencyService {
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}
  private readonly logger = new Logger(CurrencyService.name);
  private readonly API_URL =
    'https://latest.currency-api.pages.dev/v1/currencies/usd.json';

  async getCurrencyRates(): Promise<CurrencyRates> {
    try {
      // caching currencies API response to avoid unnecessary API requests
      const cachedResponse = await this.cacheManager.get(
        CacheKeysEnum.CURRENCIES,
      );
      if (cachedResponse) {
        return cachedResponse as CurrencyRates;
      }

      const response = await axios.get(this.API_URL);
      const rates = response.data.usd;

      const currencies = ['usd', 'eur', 'brl', 'gbp', 'jpy'];

      const extractedRates: Record<string, number> = {};
      for (const currency of currencies) {
        extractedRates[currency] = rates[currency];
      }

      this.cacheManager.set(
        CacheKeysEnum.CURRENCIES,
        extractedRates,
        CacheKeysTTLEnum.CURRENCIES,
      );

      return extractedRates as CurrencyRates;
    } catch (error) {
      this.logger.error('Error when fetching Currencies API:', error.message);
      throw error;
    }
  }
}
