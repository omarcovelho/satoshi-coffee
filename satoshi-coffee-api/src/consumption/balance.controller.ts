import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/guards/jwt.guart";
import { BalanceService } from "./balance.service";

@UseGuards(JwtAuthGuard)
@Controller('balance')
export class BalanceController {
    constructor(
        private readonly balanceService: BalanceService
    ) {}

    @Get()
    @UseGuards(JwtAuthGuard)
    async getDrinkBalance(@Req() req) {
        const userId = req.user.id;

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

}