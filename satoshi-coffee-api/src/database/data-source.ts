import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from 'dotenv';
config(); // carrega .env se quiser

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: +(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'postgres',
  database: process.env.DB_NAME || 'satoshi_coffee',
  entities: ['src/**/*.entity.ts'],
  migrations: ['src/database/migrations/*.ts'],
  migrationsTableName: 'typeorm_migrations',
  synchronize: false,
  // dica: se você usa schemas no Postgres:
  // schema: 'public',
});