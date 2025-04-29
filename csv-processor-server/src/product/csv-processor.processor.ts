import * as fs from 'fs';
import * as csvParser from 'csv-parser';
import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { Tokens as CurrencyTokens } from '../currency/currency.tokens';
import { ProductRepository } from './repositories/product.repository';
import { AddProjectDto } from './dtos/add-product.dto';
import { Inject } from '@nestjs/common';
import { CurrencyService } from '../currency/currency.service';
import { parsePrice } from './helpers/parse-price.helper';
import { CurrencyRates } from '../currency/types/currency-rates.types';
import { CacheService } from '../redis/cache.service';

type CsvRow = { name: string; price: string; expiration?: string };
interface ProgressCalculationResult {
  processedBytes: number;
  progress: number;
}

@Processor('csv')
export class CsvProcessor {
  constructor(
    private readonly productRepository: ProductRepository,
    @Inject(CurrencyTokens.OPERATIONS)
    private readonly currencyService: CurrencyService,
    private readonly cacheService: CacheService,
  ) {}

  calculateProgress(
    row: CsvRow,
    processedBytes: number,
    fileSize: number,
  ): ProgressCalculationResult {
    const rowBytes = Buffer.byteLength(JSON.stringify(row), 'utf8');
    const updatedProcessedBytes = processedBytes + rowBytes;
    const progress = Math.min((updatedProcessedBytes / fileSize) * 100, 100);

    return {
      processedBytes: updatedProcessedBytes,
      progress,
    };
  }

  formatPricesInMultipleCurrencies(basePrice: number, rates: CurrencyRates) {
    return ['usd', 'eur', 'brl', 'gbp', 'jpy'].reduce(
      (acc, curr) => {
        acc[`price_${curr}`] =
          curr === 'usd' ? basePrice : basePrice * rates[curr];
        return acc;
      },
      {} as Record<
        'price_usd' | 'price_eur' | 'price_brl' | 'price_gbp' | 'price_jpy',
        number
      >,
    );
  }

  @Process()
  async handleCSV(job: Job<{ filePath: string; processId: string }>) {
    const { filePath, processId } = job.data;
    let results: AddProjectDto[] = [];

    let processedBytes = 0;
    const fileSize = fs.statSync(filePath).size;

    const rates: CurrencyRates = await this.currencyService.getCurrencyRates();

    const stream = fs
      .createReadStream(filePath)
      .pipe(csvParser({ separator: ';' }));

    for await (const row of stream as AsyncIterable<CsvRow>) {
      const { processedBytes: updatedProcessedBytes, progress } =
        this.calculateProgress(row, processedBytes, fileSize);
      processedBytes = updatedProcessedBytes;

      const basePrice = parsePrice(row.price);
      const prices = this.formatPricesInMultipleCurrencies(basePrice, rates);

      results.push({
        name: row.name,
        expiration: row?.expiration ? new Date(row.expiration) : null,
        ...prices,
      });

      await this.cacheService.setStatus(processId, {
        type: 'progress',
        value: progress.toFixed(2),
      });

      // saves data in batches
      if (results.length >= 5000) {
        await this.productRepository.insertProducts(results);
        results = [];
      }
    }

    if (results.length > 0) {
      await this.productRepository.insertProducts(results);
    }

    await this.cacheService.completeStatus(processId);
  }
}
