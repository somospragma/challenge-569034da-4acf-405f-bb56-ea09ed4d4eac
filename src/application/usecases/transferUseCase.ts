import { Injectable } from '@nestjs/common';
import { TransferRepository } from '../../infrastructure/repositories/transferRepository';
import { Transfer } from '../../domain/entities/transfer';

@Injectable()
export class TransferUseCase {
  constructor(private readonly transferRepository: TransferRepository) {}

  async execute(fromAccount: string, toAccount: string, amount: number): Promise<Transfer> {
    const transfer = new Transfer();
    transfer.fromAccount = fromAccount;
    transfer.toAccount = toAccount;
    transfer.amount = amount;
    transfer.timestamp = new Date();
    return this.transferRepository.save(transfer);
  }
}