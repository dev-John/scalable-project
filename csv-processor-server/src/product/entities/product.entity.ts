import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'products' })
export class ProductEntity {
  @ApiProperty({ example: '61d2469c979c' })
  @PrimaryGeneratedColumn()
  id: string;

  @ApiProperty({ example: 'Calypso - Lemonade' })
  @Column()
  name: string;

  @ApiProperty({ example: 62.39 })
  @Column('numeric', { precision: 10, scale: 2 })
  price_usd: number;

  @ApiProperty({ example: 62.39 })
  @Column('numeric', { precision: 10, scale: 2 })
  price_brl: number;

  @ApiProperty({ example: 62.39 })
  @Column('numeric', { precision: 10, scale: 2 })
  price_eur: number;

  @ApiProperty({ example: 62.39 })
  @Column('numeric', { precision: 10, scale: 2 })
  price_gbp: number;

  @ApiProperty({ example: 62.39 })
  @Column('numeric', { precision: 10, scale: 2 })
  price_jpy: number;

  @ApiProperty({ example: '2022-05-24T14:47:55.036236' })
  @Column({ nullable: true })
  expiration: Date;
}
