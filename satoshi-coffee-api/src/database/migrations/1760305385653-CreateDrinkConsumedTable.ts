import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateDrinkConsumedTable1760305385653 implements MigrationInterface {
    name = 'CreateDrinkConsumedTable1760305385653'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "drink_consumed" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "drinkName" character varying(100) NOT NULL, "caffeineMg" integer NOT NULL, "consumed_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "user_id" uuid, CONSTRAINT "pk_drink_consumed_id" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "drink_consumed" ADD CONSTRAINT "fk_drink_consumed_user_id" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "drink_consumed" DROP CONSTRAINT "fk_drink_consumed_user_id"`);
        await queryRunner.query(`DROP TABLE "drink_consumed"`);
    }

}
