import { Module } from '@nestjs/common';
import { ConsumptionService } from './consumption.service';
import { ConsumptionController } from './consumption.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DrinkConsumed } from './entities/drink-consumed.entity';
import { Drink } from 'src/drinks/entities/drink.entity';
import { User } from 'src/users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DrinkConsumed, Drink, User])],
  providers: [ConsumptionService],
  controllers: [ConsumptionController]
})
export class ConsumptionModule {}
