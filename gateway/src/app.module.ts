import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DestinasiModule } from './destinasi/destinasi.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  // imports: [DestinasiModule, ConfigModule.forRoot()],
  imports: [DestinasiModule, ConfigModule.forRoot({ isGlobal: true })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
