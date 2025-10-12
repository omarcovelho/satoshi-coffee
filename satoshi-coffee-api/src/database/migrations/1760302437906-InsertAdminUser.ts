import { MigrationInterface, QueryRunner } from "typeorm";
import * as bcrypt from 'bcrypt';

export class InsertAdminUser1760302437906 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
            
        if (process.env.RUN_SEEDS !== 'true') {
            console.log('Skipping dev seed migration');
            return;
        }

        console.log('Inserting development user...');
        
        const password = await bcrypt.hash('admin123', 10);

        await queryRunner.query(
            `INSERT INTO "user" ("email", "password", "created_at", "updated_at")
            VALUES ($1, $2, NOW(), NOW())`,
            ['admin@example.com', password],
            );
    }
     

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `DELETE FROM "user" WHERE "email" = $1`,
            ['admin@example.com'],
        );
    }

}
