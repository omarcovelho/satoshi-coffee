import { MigrationInterface, QueryRunner } from "typeorm";

export class Auto1760238438422 implements MigrationInterface {
    name = 'Auto1760238438422'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "drink" ("pk_id" SERIAL NOT NULL, "name" character varying(100) NOT NULL, "caffeineMg" integer NOT NULL, "image" text NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_52d6d9671773f6189ef2b358df9" PRIMARY KEY ("pk_id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "drink"`);
    }

}
