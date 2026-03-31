import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';

@Injectable()
export class PaymentsService {
  constructor(@InjectRepository(Payment) private repo: Repository<Payment>) {}

  async processPayment(data: any) {
    // Simulate: 95% success rate
    const status = Math.random() > 0.05 ? 'Success' : 'Failed';
    const txnId  = `TXN-${data.payment_method.toUpperCase()}-${Date.now()}`;

    const payment = this.repo.create({
      booking_id:     data.booking_id,
      amount:         data.amount,
      payment_method: data.payment_method,
      payment_status: status,
      transaction_id: txnId,
    });
    return this.repo.save(payment);
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { payment_id: id }, relations: ['booking'] });
  }

  findByBooking(bookingId: number) {
    return this.repo.findOne({ where: { booking_id: bookingId } });
  }
}
