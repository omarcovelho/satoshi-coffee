import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { DrinkConsumed } from './entities/drink-consumed.entity';
import { Drink } from '../drinks/entities/drink.entity';

@Injectable()
export class ConsumptionService {
  private readonly MAX_CAFFEINE_PER_DAY = 400; // mg (mova p/ Config depois)

  constructor(
    @InjectRepository(DrinkConsumed) private readonly repo: Repository<DrinkConsumed>,
    @InjectRepository(Drink) private readonly drinkRepo: Repository<Drink>,
  ) {}

  async listHistory(userId: string, page = 1, limit = 10) {
    const [items, total] = await this.repo.findAndCount({
      where: { user: { id: userId } },
      order: { consumedAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { total, page, limit, items };
  }

  async consumeDrink(userId: string, drinkId: string) {
    const drink = await this.drinkRepo.findOne({ where: { id: drinkId } });
    if (!drink) throw new BadRequestException('Drink not found');

    // janela do dia (UTC). Ajuste se quiser TZ do usuário.
    const now = new Date();
    const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0,0,0,0));
    const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()+1, 0,0,0,0));

    const today = await this.repo.find({
      where: { user: { id: userId }, consumedAt: Between(start, end) },
      select: ['caffeineMg'],
    });
    const totalToday = today.reduce((sum, r) => sum + r.caffeineMg, 0);
    const projected = totalToday + drink.caffeineMg;

    if (projected > this.MAX_CAFFEINE_PER_DAY) {
      throw new BadRequestException(
        `Daily caffeine limit reached: ${totalToday}/${this.MAX_CAFFEINE_PER_DAY} mg`,
      );
    }

    const rec = this.repo.create({
      user: { id: userId },
      drinkName: drink.name,
      caffeineMg: drink.caffeineMg,
    });
    return this.repo.save(rec);
  }

  async getUserDailyConsumption(userId: string): Promise<number> {
        const startOfDay = new Date()
        startOfDay.setHours(0, 0, 0, 0)

        const endOfDay = new Date(startOfDay)
        endOfDay.setDate(endOfDay.getDate() + 1)

        const drinks = await this.repo
            .createQueryBuilder('drink')
            .leftJoin('drink.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('drink.consumedAt BETWEEN :start AND :end', {
            start: startOfDay,
            end: endOfDay,
            })
            .select(['drink.caffeineMg'])
            .getMany()

        console.log(drinks);
        console.log(userId);

        return drinks.reduce((sum, d) => sum + d.caffeineMg, 0)
    }
}
