import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { BullModule } from '@nestjs/bull';
import { CsvProcessor } from './csv-processor.processor';
import { ProductRepository } from './repositories/product.repository';
import { Tokens } from './product.tokens';
import { DataSource } from 'typeorm';
import { ProductEntity } from './entities/product.entity';
import { DatabaseModule } from '../database/database.module';
import { CurrencyModule } from '../currency/currency.module';
import { SseModule } from '../sse/sse.module';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'csv',
    }),
    DatabaseModule,
    CurrencyModule,
    SseModule,
  ],
  controllers: [ProductController],
  providers: [
    ProductService,
    CsvProcessor,
    ProductRepository,
    {
      provide: Tokens.PRODUCT_REPOSITORY,
      useFactory: (dataSource: DataSource) =>
        dataSource.getRepository(ProductEntity),
      inject: [Tokens.DATABASE_PROVIDER],
    },
  ],
})
export class ProductModule {}
