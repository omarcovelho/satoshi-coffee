import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Redeem } from './entities/redeem.entity';
import { User } from '../users/entities/user.entity';
import { DrinkConsumed } from '../consumption/entities/drink-consumed.entity';
import { BlockChainService } from './block-chain.service';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class RedeemService {
  private readonly logger = new Logger(RedeemService.name);

  constructor(
    private readonly usersService: UsersService,

    @InjectRepository(Redeem)
    private readonly redeemRepo: Repository<Redeem>,

    @InjectRepository(DrinkConsumed)
    private readonly drinksRepo: Repository<DrinkConsumed>,

    private readonly blockchain: BlockChainService,
  ) {}

  async redeemTokens(user: User): Promise<Redeem> {

    const existingUser = await this.usersService.findById(user.id);
    
    if (!existingUser.walletAddress) {
      throw new BadRequestException('User has no wallet linked');
    }

    // Get all unredeemed drinks
    const unredeemedDrinks = await this.drinksRepo.find({
      where: { user: { id: user.id }, redeemed: false },
      order: { consumedAt: 'ASC' },
    });

    if (unredeemedDrinks.length < 5) {
      throw new BadRequestException('Not enough drinks to redeem CoffeeCoins');
    }

    // Determine number of tokens
    const drinksPerToken = 5;
    const tokensToMint = Math.floor(unredeemedDrinks.length / drinksPerToken);
    const drinksRedeemed = tokensToMint * drinksPerToken;

    this.logger.log(
      `Redeeming ${drinksRedeemed} drinks -> ${tokensToMint} CoffeeCoins for ${user.walletAddress}`
    );

    // Blockchain mint
    let txHash: string | null = null;
    try {
      txHash = await this.blockchain.mintTokens(existingUser.walletAddress, tokensToMint);
    } catch (err) {
      this.logger.error('Blockchain mint failed', err);
      throw new BadRequestException('Blockchain mint failed');
    }

    // Create redeem record
    const redeem = this.redeemRepo.create({
      user,
      drinksRedeemed,
      tokensMinted: tokensToMint,
      txHash,
    });
    await this.redeemRepo.save(redeem);

    // Mark redeemed drinks
    const drinksToUpdate = unredeemedDrinks.slice(0, drinksRedeemed);
    for (const drink of drinksToUpdate) {
      drink.redeemed = true;
      drink.redeemBy = redeem;
    }
    await this.drinksRepo.save(drinksToUpdate);

    this.logger.log(`Redeem complete: tx=${txHash}`);

    return redeem;
  }

  async findByUser(userId: string): Promise<Redeem[]> {
    return this.redeemRepo.find({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
    });
  }
}
