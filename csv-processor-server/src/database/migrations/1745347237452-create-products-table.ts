import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProductsTable1745347237452 implements MigrationInterface {
  name = 'CreateProductsTable1745347237452';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "products" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "price_usd" numeric(10,2) NOT NULL, "price_brl" numeric(10,2) NOT NULL, "price_eur" numeric(10,2) NOT NULL, "price_gbp" numeric(10,2) NOT NULL, "price_jpy" numeric(10,2) NOT NULL, "expiration" TIMESTAMP, CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "products"`);
  }
}
