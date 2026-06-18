import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transfer } from '../../domain/entities/transfer';

@Injectable()
export class TransferRepository {
  constructor(
    @InjectRepository(Transfer)
    private readonly transferRepository: Repository<Transfer>
  ) {}

  async save(transfer: Transfer): Promise<Transfer> {
    return this.transferRepository.save(transfer);
  }
}