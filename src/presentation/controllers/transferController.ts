import { Controller, Post, Body } from '@nestjs/common';
import { TransferUseCase } from '../../application/usecases/transferUseCase';
import { Transfer } from '../../domain/entities/transfer';

@Controller('transfers')
export class TransferController {
  constructor(private readonly transferUseCase: TransferUseCase) {}

  @Post()
  async create(@Body() transferDto: { fromAccount: string; toAccount: string; amount: number }): Promise<Transfer> {
    return this.transferUseCase.execute(transferDto.fromAccount, transferDto.toAccount, transferDto.amount);
  }
}