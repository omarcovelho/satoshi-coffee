import { Module } from '@nestjs/common';
import { ConsumptionService } from './consumption.service';
import { ConsumptionController } from './consumption.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DrinkConsumed } from './entities/drink-consumed.entity';
import { Drink } from 'src/drinks/entities/drink.entity';
import { User } from 'src/users/entities/user.entity';
import { BalanceController } from './balance.controller';
import { BalanceService } from './balance.service';
import { Redeem } from './entities/redeem.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DrinkConsumed, Drink, User, Redeem])],
  providers: [ConsumptionService, BalanceService],
  controllers: [ConsumptionController, BalanceController]
})
export class ConsumptionModule {}
