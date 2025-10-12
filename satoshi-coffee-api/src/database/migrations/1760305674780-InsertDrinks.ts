import { MigrationInterface, QueryRunner } from "typeorm";

export class InsertDrinks1760305674780 implements MigrationInterface {

    public async up(q: QueryRunner): Promise<void> {

        if (process.env.RUN_SEEDS !== 'true') {
            console.log('Skipping dev seed migration');
            return;
        }
        
        await q.query(`
        INSERT INTO drink (id, name, "caffeineMg", image, created_at, updated_at)
        VALUES
            (gen_random_uuid(), 'Espresso', 80, 'espresso.png', NOW(), NOW()),
            (gen_random_uuid(), 'Double Espresso', 160, 'double_espresso.png', NOW(), NOW()),
            (gen_random_uuid(), 'Americano', 95, 'americano.png', NOW(), NOW()),
            (gen_random_uuid(), 'Cappuccino', 75, 'cappuccino.png', NOW(), NOW()),
            (gen_random_uuid(), 'Latte', 75, 'latte.png', NOW(), NOW()),
            (gen_random_uuid(), 'Macchiato', 85, 'macchiato.png', NOW(), NOW()),
            (gen_random_uuid(), 'Cold Brew', 200, 'cold_brew.png', NOW(), NOW()),
            (gen_random_uuid(), 'Iced Coffee', 120, 'iced_coffee.png', NOW(), NOW()),
            (gen_random_uuid(), 'Flat White', 90, 'flat_white.png', NOW(), NOW()),
            (gen_random_uuid(), 'Mocha', 90, 'mocha.png', NOW(), NOW()),
            (gen_random_uuid(), 'Decaf Coffee', 5, 'decaf_coffee.png', NOW(), NOW()),
            (gen_random_uuid(), 'Green Tea', 35, 'green_tea.png', NOW(), NOW()),
            (gen_random_uuid(), 'Black Tea', 45, 'black_tea.png', NOW(), NOW()),
            (gen_random_uuid(), 'Energy Drink (250ml)', 80, 'energy_drink_250ml.png', NOW(), NOW()),
            (gen_random_uuid(), 'Cola (350ml)', 35, 'cola_350ml.png', NOW(), NOW());
        `);
  }

  public async down(q: QueryRunner): Promise<void> {
    await q.query(`
      DELETE FROM drink WHERE name IN (
        'Espresso','Double Espresso','Americano','Cappuccino','Latte','Macchiato',
        'Cold Brew','Iced Coffee','Flat White','Mocha','Decaf Coffee',
        'Green Tea','Black Tea','Energy Drink (250ml)','Cola (350ml)'
      );
    `);
  }

}
