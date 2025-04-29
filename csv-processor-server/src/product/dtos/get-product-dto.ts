import { ApiProperty } from '@nestjs/swagger';

export enum SortByOptionsEnum {
  NAME = 'name',
  PRICE = 'price_usd',
  PRICE_BRL = 'price_brl',
  PRICE_EUR = 'price_eur',
  PRICE_GBP = 'price_gbp',
  PRICE_JPY = 'price_jpy',
  EXPIRATION = 'expiration',
}

export enum OrderByOptionsEnum {
  ASC = 'ASC',
  DESC = 'DESC',
}

export class GetProductDto {
  @ApiProperty({ example: 'Calypso - Lemonade' })
  name?: string;

  @ApiProperty({ example: 10 })
  price?: number;

  @ApiProperty({ example: '2023-05-24' })
  expiration?: string;

  @ApiProperty({ example: 'name' })
  sortBy?: 'name' | 'price_usd' | 'expiration';

  @ApiProperty({ example: 'DESC', default: 'ASC' })
  order: 'ASC' | 'DESC' = 'ASC';

  @ApiProperty({ example: 50, default: 100 })
  limit: number;

  @ApiProperty({ example: 1, default: 0 })
  offset: number = 0;
}
