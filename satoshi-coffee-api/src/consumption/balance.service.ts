import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { DrinkConsumed } from "./entities/drink-consumed.entity";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class BalanceService {
    constructor(
        @InjectRepository(DrinkConsumed) private readonly drinkConsumedRepo: Repository<DrinkConsumed>
    ) {}
    
    async getRedeemedDrinksByUser(userId: string) {
        return this.drinkConsumedRepo.count({ where: { user: { id: userId }, redeemed: true } });
    }

    async countByUser(userId: string): Promise<number> {
        return this.drinkConsumedRepo.count({ where: { user: { id: userId } } });
    }

}