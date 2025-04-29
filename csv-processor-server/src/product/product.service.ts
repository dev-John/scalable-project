import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { ProductRepository } from './repositories/product.repository';
import { GetProductDto } from './dtos/get-product-dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectQueue('csv') private csvQueue: Queue,
    private readonly productRepository: ProductRepository,
  ) {}

  async queueCSVProcessing(filePath: string, processId: string) {
    try {
      await this.csvQueue.add(
        { filePath, processId },
        {
          removeOnComplete: false,
          removeOnFail: false,
        },
      );

      return { message: 'CSV processing started', processId };
    } catch (error) {
      throw error;
    }
  }

  async getProducts(filterData: GetProductDto) {
    return this.productRepository.getProducts(filterData);
  }
}
