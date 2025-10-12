import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Drink } from './entities/drink.entity';
import { Repository } from 'typeorm';
import { promises } from 'dns';

@Injectable()
export class DrinksService {
  constructor(@InjectRepository(Drink) private repo: Repository<Drink>) {}

  create(data: Partial<Drink>): Promise<Drink> {
    const drink = this.repo.create(data);
    return this.repo.save(drink);
  }

  findAll(): Promise<Drink[]> {
    return this.repo.find();
  }

  async findOne(id: string): Promise<Drink> {
    const drink = await this.repo.findOne({ where: { id } });
    if (!drink) throw new NotFoundException(`Drink with id ${id} not found`);
    return drink;
  }

  async update(id: string, data: Partial<Drink>) {
    const drink = await this.findOne(id);
    Object.assign(drink, data);
    return this.repo.save(drink);
  }

  async remove(id: number) {
    const result = await this.repo.delete(id);
    if(result.affected === 0)
        throw new NotFoundException(`Drink with id ${id} not found`);
  }
}
