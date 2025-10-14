import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DrinksModule } from './drinks/drinks.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConsumptionModule } from './consumption/consumption.module';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal: true}),
    TypeOrmModule.forRootAsync({
        imports: [ConfigModule], // garante que o ConfigService está disponível
        inject: [ConfigService],
        useFactory: async (config: ConfigService) => ({
            type: 'postgres',
            url: config.get<string>("DATABASE_URL"),
            autoLoadEntities: true,
            synchronize: false
        })
    }),
    DrinksModule,
    UsersModule,
    AuthModule,
    ConsumptionModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
