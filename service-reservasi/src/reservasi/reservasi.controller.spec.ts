import { Test, TestingModule } from '@nestjs/testing';
import { ReservasiController } from './reservasi.controller';
import { PrismaService } from '../prisma.service';

describe('ReservasiController', () => {
  let controller: ReservasiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReservasiController],
      providers: [
        {
          provide: PrismaService,
          useValue: {
            reservasi: {
              findMany: jest.fn(),
              findUnique: jest.fn(),
              create: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    controller = module.get<ReservasiController>(ReservasiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
