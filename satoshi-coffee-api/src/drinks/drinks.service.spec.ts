import { Test, TestingModule } from '@nestjs/testing';
import { DrinksService } from './drinks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Drink } from './entities/drink.entity';
import { NotFoundException } from '@nestjs/common';

describe('DrinksService', () => {
  let service: DrinksService;
  let repo: jest.Mocked<any>;

  const mockDrinkRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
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

    service = module.get(DrinksService);
    repo = module.get(getRepositoryToken(Drink));
  });

  beforeEach(() => jest.clearAllMocks());


  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create() - should create and save a drink', async () => {
    const data = { name: 'Espresso', caffeineMg: 80 };
    const entity = { id: 1, ...data };

    repo.create.mockReturnValue(data);
    repo.save.mockResolvedValue(entity);

    const result = await service.create(data);

    expect(repo.create).toHaveBeenCalledWith(data);
    expect(repo.save).toHaveBeenCalledWith(data);
    expect(result).toEqual(entity);
  });

  it('findAll() - should return all drinks', async () => {
    const drinks = [
      { id: 1, name: 'Espresso', caffeineMg: 80 },
      { id: 2, name: 'Latte', caffeineMg: 60 },
    ];

    repo.find.mockResolvedValue(drinks);

    const result = await service.findAll();

    expect(repo.find).toHaveBeenCalledTimes(1);
    expect(result).toEqual(drinks);
  });

  it('findOne() - should return a drink when found', async () => {
    const drink = { id: 1, name: 'Espresso', caffeineMg: 80 };

    repo.findOne.mockResolvedValue(drink);

    const result = await service.findOne(1);

    expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    expect(result).toEqual(drink);
  });

  it('findOne() - should throw NotFoundException when missing', async () => {
    repo.findOne.mockResolvedValue(null);

    await expect(service.findOne(1)).rejects.toThrow(NotFoundException);
  });

  it('update() - should merge existing and save', async () => {
    const existing = { id: 1, name: 'Espresso', caffeineMg: 80 };
    const updated = { ...existing, caffeineMg: 100 };

    repo.findOne.mockReturnValue(existing);
    repo.save.mockResolvedValue(updated);

    const result = await service.update(1, { caffeineMg: 100 });

    expect(repo.findOne).toHaveBeenCalledWith({where: {id:1}});
    expect(repo.save).toHaveBeenCalledWith(updated);
    expect(result).toEqual(updated);
  });

  it('update() - should throw NotFoundException when id not found', async () => {
    repo.findOne.mockReturnValue(null);

    await expect(service.update(1, { caffeineMg: 100 })).rejects.toThrow(NotFoundException);

    expect(repo.save).toHaveBeenCalledTimes(0);
  });

  it('remove() - should delete and not throw when found', async () => {
    repo.delete.mockResolvedValue({ affected: 1 });

    await service.remove(1);

    expect(repo.delete).toHaveBeenCalledWith(1);
  });

  it('remove() - should throw NotFoundException when nothing deleted', async () => {
    repo.delete.mockResolvedValue({ affected: 0 });

    await expect(service.remove(999)).rejects.toThrow(NotFoundException);
  });
});
