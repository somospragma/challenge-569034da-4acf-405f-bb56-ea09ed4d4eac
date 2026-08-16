import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from '../config/database.config';
import { Transfer } from './domain/entities/transfer';
import { TransferRepository } from './infrastructure/repositories/transferRepository';
import { TransferUseCase } from './application/usecases/transferUseCase';
import { TransferController } from './presentation/controllers/transferController';

@Module({
  imports: [
    TypeOrmModule.forRoot(databaseConfig),
    TypeOrmModule.forFeature([Transfer]),
  ],
  controllers: [TransferController],
  providers: [TransferUseCase, TransferRepository],
})
export class AppModule {}
