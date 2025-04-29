import { ApiProperty } from '@nestjs/swagger';

export class AddProjectDto {
  @ApiProperty({ example: 'Calypso - Lemonade' })
  name: string;

  @ApiProperty({ example: 62.39 })
  price_usd: number;

  @ApiProperty({ example: 62.39 })
  price_brl: number;

  @ApiProperty({ example: 62.39 })
  price_eur: number;

  @ApiProperty({ example: 62.39 })
  price_gbp: number;

  @ApiProperty({ example: 62.39 })
  price_jpy: number;

  @ApiProperty({ example: '2022-05-24T14:47:55.036236' })
  expiration: Date;
}
