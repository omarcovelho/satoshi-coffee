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
import { BlockChainService } from './block-chain.service';
import { RedeemService } from './redeem.service';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([DrinkConsumed, Drink, User, Redeem])],
  providers: [ConsumptionService, BalanceService, BlockChainService, RedeemService],
  controllers: [ConsumptionController, BalanceController]
})
export class ConsumptionModule {}
