import { Test, TestingModule } from '@nestjs/testing';
import { DrinksService } from './drinks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Drink } from './drink.entity';

describe('DrinksService', () => {
  let service: DrinksService;

  const mockDrinkRepository = {
    
};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DrinksService,
        {
          provide: getRepositoryToken(Drink),
          useValue: mockDrinkRepository,
        }
    ],
    }).compile();

    service = module.get<DrinksService>(DrinksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
