import { IsInt, IsString, IsNotEmpty, IsIn } from 'class-validator';

export class ProcessPaymentDto {
  @IsInt()
  @IsNotEmpty()
  booking_id: number;

  @IsString()
  @IsNotEmpty()
  @IsIn(['UPI', 'Card', 'NetBanking', 'Wallet', 'Cash'])
  payment_method: string;
}
