import { Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/guards/jwt.guart";
import { BalanceService } from "./balance.service";
import { User } from "src/auth/user.decorator";
import { RedeemService } from "./redeem.service";

@UseGuards(JwtAuthGuard)
@Controller('balance')
export class BalanceController {
    constructor(
        private readonly balanceService: BalanceService,
        private readonly redeemService: RedeemService
    ) {}

    @Get()
    async getDrinkBalance(@User() user) {
        const userId = user.id;

        // total drinks consumed by user
        const totalDrinks = await this.balanceService.countByUser(userId);

        // drinks that have already been redeemed (from Redeem entity)
        const redeemedDrinks = await this.balanceService.getRedeemedDrinksByUser(userId);

        // derived values
        const availableDrinks = totalDrinks - redeemedDrinks;
        const redeemableTokens = Math.floor(availableDrinks / 5);

        return {
            totalDrinks,
            redeemedDrinks,
            availableDrinks,
            redeemableTokens,
        };
    }

  @Post('redeem')
  async redeem(@User() user) {

    const result = await this.redeemService.redeemTokens(user);
    return {
      message: 'Redeem successful',
      txHash: result.txHash,
      tokensMinted: result.tokensMinted,
      drinksRedeemed: result.drinksRedeemed,
    };
  }

}