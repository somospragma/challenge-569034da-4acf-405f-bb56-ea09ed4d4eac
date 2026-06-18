import { Test, TestingModule } from '@nestjs/testing';
import { TransferUseCase } from '../src/application/usecases/transferUseCase';
import { TransferRepository } from '../src/infrastructure/repositories/transferRepository';
import { Transfer } from '../src/domain/entities/transfer';

describe('TransferUseCase', () => {
  let transferUseCase: TransferUseCase;
  let transferRepository: TransferRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TransferUseCase, TransferRepository],
    }).compile();

    transferUseCase = module.get<TransferUseCase>(TransferUseCase);
    transferRepository = module.get<TransferRepository>(TransferRepository);
  });

  it('should be defined', () => {
    expect(transferUseCase).toBeDefined();
  });

  it('should create a transfer', async () => {
    const transfer = new Transfer();
    transfer.fromAccount = '123';
    transfer.toAccount = '456';
    transfer.amount = 100;
    transfer.timestamp = new Date();

    jest.spyOn(transferRepository, 'save').mockResolvedValue(transfer);

    const result = await transferUseCase.execute('123', '456', 100);

    expect(result).toEqual(transfer);
    expect(transferRepository.save).toHaveBeenCalledWith(transfer);
  });
});