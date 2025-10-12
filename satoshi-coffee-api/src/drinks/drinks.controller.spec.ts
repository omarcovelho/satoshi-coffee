import { Test, TestingModule } from '@nestjs/testing';
import { DrinksController } from './drinks.controller';
import { INestApplication, NotFoundException, ValidationPipe } from '@nestjs/common';
import { DrinksService } from './drinks.service';
import { CreateDrinkDto } from './dto/create-drink.dto';
import { Drink } from './entities/drink.entity';

import request from 'supertest';
import { UpdateDrinkDto } from './dto/update-drink.dto';

describe('DrinksController (mocked service, HTTP layer)', () => {
  let app: INestApplication;

  const mockDrinksService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
        controllers: [DrinksController],
        providers: [DrinksService],
    })
    .overrideProvider(DrinksService)
    .useValue(mockDrinksService)
    .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('POST /drinks should call service.create and return 201', async () => {
    //set dtos
    const dto: CreateDrinkDto = { name: 'Espresso', caffeineMg: 80};

    //set mock return
    const output: Drink = {id: 1, ...dto };
    mockDrinksService.create.mockResolvedValue(output);

    //make call
    const res = await request(app.getHttpServer())
        .post('/drinks')
        .send(dto)
        .expect(201);

    //assertions
    expect(res.body).toEqual(output);
    expect(mockDrinksService.create).toHaveBeenCalledWith(dto);
  });

  it('POST /drinks - should return 400 for invalid body', async () => {
    const invalid = { caffeineMg: 'a lot' };
    const res = await request(app.getHttpServer())
      .post('/drinks')
      .send(invalid)
      .expect(400);

    expect(res.body.message).toContain('name should not be empty');
    expect(mockDrinksService.create).toHaveBeenCalledTimes(0);
  });

  it('GET /drinks - should return all drinks', async () => {
    const mockList = [
      { id: 1, name: 'Espresso', caffeineMg: 80 },
      { id: 2, name: 'Latte', caffeineMg: 60 },
    ];
    mockDrinksService.findAll.mockResolvedValue(mockList);

    const res = await request(app.getHttpServer()).get('/drinks').expect(200);

    expect(res.body).toEqual(mockList);
    expect(mockDrinksService.findAll).toHaveBeenCalledTimes(1);
  });

  it('GET /drinks/:id - should return 404 if not found', async () => {
    mockDrinksService.findOne.mockRejectedValue(
        new NotFoundException('Drink with id 999 not found')
    );

    const res = await request(app.getHttpServer())
      .get('/drinks/999')
      .expect(404);

    expect(res.body.message).toContain('Drink with id 999 not found');
  });
  
  it('PATCH /drinks/:id - should update and return drink', async () => {
    const dto: UpdateDrinkDto = { caffeineMg: 100 };
    const updated = { id: 1, name: 'Espresso', caffeineMg: 100 };

    mockDrinksService.update.mockResolvedValue(updated);

    const res = await request(app.getHttpServer())
      .patch('/drinks/1')
      .send(dto)
      .expect(200);

    expect(res.body).toEqual(updated);
    expect(mockDrinksService.update).toHaveBeenCalledWith(1, dto);
  });
  
  it('PATCH /drinks/:id - should return 404 if not found', async () => {
    const dto: UpdateDrinkDto = { caffeineMg: 100 };

    mockDrinksService.update.mockRejectedValue(
        new NotFoundException('Drink with id 999 not found')
    );

    const res = await request(app.getHttpServer())
      .patch('/drinks/999')
      .send(dto)
      .expect(404);

    expect(res.body.message).toContain('Drink with id 999 not found');
  });

  it('DELETE /drinks/:id - should call service.remove and return 204', async () => {
    mockDrinksService.remove.mockResolvedValue(undefined);

    await request(app.getHttpServer()).delete('/drinks/1').expect(204);

    expect(mockDrinksService.remove).toHaveBeenCalledWith(1);
  });
});
