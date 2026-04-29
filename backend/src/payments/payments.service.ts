import { Injectable, NotFoundException, BadRequestException, ForbiddenException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Payment } from './payment.entity';
import { Booking } from '../bookings/booking.entity';
import { ProcessPaymentDto } from './dto/process-payment.dto';
import * as crypto from 'crypto';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment) private paymentRepo: Repository<Payment>,
    @InjectRepository(Booking) private bookingRepo: Repository<Booking>,
    private dataSource: DataSource,
  ) {}

  async processPayment(dto: ProcessPaymentDto, userId: number) {
    const { booking_id, payment_method } = dto;

    // 1. Fetch Booking and Check Ownership
    const booking = await this.bookingRepo.findOne({ 
        where: { booking_id },
        relations: ['user'] 
    });

    if (!booking) throw new NotFoundException('Booking not found');
    
    // Ownership Check
    if (booking.user_id !== userId) {
        throw new ForbiddenException('You do not have permission to pay for this booking');
    }

    // 2. Lifecycle Validation
    if (booking.booking_status === 'Cancelled') {
        throw new BadRequestException('Cannot pay for a cancelled booking');
    }
    if (booking.booking_status === 'Confirmed') {
        throw new BadRequestException('Booking is already confirmed and paid');
    }

    // 3. Duplicate Payment Check (Already initiated or successful)
    const existingPayment = await this.paymentRepo.findOne({ 
        where: { booking_id, payment_status: 'Success' } 
    });
    if (existingPayment) {
        throw new ConflictException('A successful payment already exists for this booking');
    }

    // 4. Start Transaction for Atomic Update
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
        // Simulate Payment Logic (95% success rate for project simulation)
        const isSuccess = Math.random() > 0.05;
        const status = isSuccess ? 'Success' : 'Failed';
        const txnId = `TXN-${payment_method}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

        // Create Payment Record
        const paymentData: Partial<Payment> = {
            booking_id,
            amount: Number(booking.total_amount),
            payment_method,
            payment_status: status,
            transaction_id: isSuccess ? txnId : null,
        };
        const payment = queryRunner.manager.create(Payment, paymentData);
        const savedPayment = await queryRunner.manager.save(payment);

        // 5. Update Booking Status only if payment was successful
        if (isSuccess) {
            await queryRunner.manager.update(Booking, booking_id, {
                booking_status: 'Confirmed'
            });
        }

        await queryRunner.commitTransaction();
        return {
            message: isSuccess ? 'Payment successful' : 'Payment failed',
            payment_status: status,
            transaction_id: savedPayment.transaction_id,
            booking_status: isSuccess ? 'Confirmed' : 'Pending'
        };

    } catch (err) {
        await queryRunner.rollbackTransaction();
        throw err;
    } finally {
        await queryRunner.release();
    }
  }

  findOne(id: number) {
    return this.paymentRepo.findOne({ 
        where: { payment_id: id }, 
        relations: ['booking', 'booking.user'] 
    });
  }

  findByBooking(bookingId: number) {
    return this.paymentRepo.findOne({ 
        where: { booking_id: bookingId },
        relations: ['booking']
    });
  }
}
