import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DestinasiController } from './destinasi.controller';
import { DestinasiV2Controller } from './destinasi-v2.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'DESTINASI_SERVICE',
        transport: Transport.TCP,
        options: { 
          // host: '127.0.0.1', 
          host: process.env.SERVICE_DESTINASI_HOST || '127.0.0.1',
          port: 5001 },
      },
      {
        name: 'RESERVASI_SERVICE',
        transport: Transport.TCP,
        options: { 
          // host: '127.0.0.1', 
          host: process.env.SERVICE_RESERVASI_HOST || '127.0.0.1',
          port: 5002 },
      },
    ]),
  ],
  controllers: [DestinasiController, DestinasiV2Controller],
})
export class DestinasiModule {}