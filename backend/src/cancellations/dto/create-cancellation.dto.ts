import { IsInt, IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateCancellationDto {
  @IsInt()
  @IsNotEmpty()
  booking_id: number;

  @IsString()
  @IsOptional()
  reason?: string;
}
