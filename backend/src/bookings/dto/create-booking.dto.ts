import { IsInt, IsArray, IsString, IsNotEmpty, ValidateNested, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

class PassengerDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @Min(1)
  @Max(120)
  age: number;

  @IsString()
  @IsNotEmpty()
  gender: string;

  @IsString()
  id_type?: string;

  @IsString()
  id_number?: string;
}

export class CreateBookingDto {
  @IsInt()
  @IsNotEmpty()
  schedule_id: number;

  @IsArray()
  @IsInt({ each: true })
  @IsNotEmpty()
  seat_ids: number[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PassengerDto)
  passengers: PassengerDto[];
}
