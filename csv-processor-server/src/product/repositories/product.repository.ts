import { Inject, Injectable } from '@nestjs/common';
import { Tokens } from '../product.tokens';
import { Brackets, Repository } from 'typeorm';
import { ProductEntity } from '../entities/product.entity';
import { AddProjectDto } from '../dtos/add-product.dto';
import { GetProductDto } from '../dtos/get-product-dto';

@Injectable()
export class ProductRepository {
  constructor(
    @Inject(Tokens.PRODUCT_REPOSITORY)
    private productRepository: Repository<ProductEntity>,
  ) {}

  async insertProducts(products: AddProjectDto[]) {
    try {
      await this.productRepository
        .createQueryBuilder()
        .insert()
        .into(ProductEntity)
        .values(products)
        .execute();
    } catch (error) {
      throw new Error('Failed to insert data');
    }
  }

  async getProducts(filterData: GetProductDto) {
    try {
      const { name, price, expiration, sortBy, order, limit, offset } =
        filterData;

      const query = this.productRepository
        .createQueryBuilder('product')
        .limit(limit || 100)
        .offset(offset || 0);

      if (name) {
        query.andWhere('product.name ILIKE :name', { name: `%${name}%` });
      }

      if (price) {
        query.andWhere(
          new Brackets((qb) =>
            qb
              .where('product.price_usd = :price', { price })
              .orWhere('product.price_brl = :price', { price })
              .orWhere('product.price_eur = :price', { price })
              .orWhere('product.price_gbp = :price', { price })
              .orWhere('product.price_jpy = :price', { price }),
          ),
        );
      }

      if (expiration) {
        query.andWhere('product.expiration = :expiration', { expiration });
      }

      if (sortBy) {
        query.orderBy(`product.${sortBy}`, order);
      }

      return await query.getMany();
    } catch (error) {
      throw new Error('Failed to get data');
    }
  }
}
