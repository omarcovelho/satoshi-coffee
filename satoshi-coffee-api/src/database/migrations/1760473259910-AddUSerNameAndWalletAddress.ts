import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserNameAndWalletAddress1760473259910 implements MigrationInterface {
    name = 'AddUserNameAndWalletAddress1760473259910'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "name" character varying`);
        await queryRunner.query(`ALTER TABLE "user" ADD "walletAddress" character varying`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "UQ_wallet_address" UNIQUE ("walletAddress")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "UQ_wallet_address"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "walletAddress"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "name"`);
    }

}
