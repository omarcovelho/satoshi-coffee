import { IsInt, IsNotEmpty, IsPositive, isPositive, IsString } from "class-validator";

export class CreateDrinkDto {
    
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsInt()
    @IsPositive()
    caffeineMg: number;
}