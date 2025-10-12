import { IsUUID } from 'class-validator';
export class ConsumeDrinkDto {
  @IsUUID() drinkId: string;
}
