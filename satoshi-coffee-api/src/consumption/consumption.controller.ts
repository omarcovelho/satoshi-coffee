import { Controller, Get, Post, Body, Query, UseGuards, Req } from '@nestjs/common';
import { ConsumptionService } from './consumption.service';
import { ListHistoryDto } from './dto/list-history.dto';
import { ConsumeDrinkDto } from './dto/consume-drink.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guart';

@UseGuards(JwtAuthGuard)
@Controller('consumption')
export class ConsumptionController {
  constructor(private readonly service: ConsumptionService) {}

  @Get('history')
  list(@Req() req, @Query() q: ListHistoryDto) {
    return this.service.listHistory(req.user.id, q.page, q.limit);
  }

  @Post()
  consume(@Req() req, @Body() dto: ConsumeDrinkDto) {
    return this.service.consumeDrink(req.user.id, dto.drinkId);
  }
}
