import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRedeemEntityAndRedeemColumnsOnDrinkConsumed1760411787587 implements MigrationInterface {
    name = 'AddRedeemEntityAndRedeemColumnsOnDrinkConsumed1760411787587'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "redeem" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "drinksRedeemed" integer NOT NULL, "tokensMinted" numeric(18,6) NOT NULL, "txHash" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "user_id" uuid, CONSTRAINT "pk_redeem_id" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "drink_consumed" ADD "redeemed" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "drink_consumed" ADD "redeem_id" uuid`);
        await queryRunner.query(`ALTER TABLE "redeem" ADD CONSTRAINT "fk_redeem_user_id" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "drink_consumed" ADD CONSTRAINT "fk_drink_consumed_redeem_id" FOREIGN KEY ("redeem_id") REFERENCES "redeem"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "drink_consumed" DROP CONSTRAINT "fk_drink_consumed_redeem_id"`);
        await queryRunner.query(`ALTER TABLE "redeem" DROP CONSTRAINT "fk_redeem_user_id"`);
        await queryRunner.query(`ALTER TABLE "drink_consumed" DROP COLUMN "redeem_id"`);
        await queryRunner.query(`ALTER TABLE "drink_consumed" DROP COLUMN "redeemed"`);
        await queryRunner.query(`DROP TABLE "redeem"`);
    }

}
