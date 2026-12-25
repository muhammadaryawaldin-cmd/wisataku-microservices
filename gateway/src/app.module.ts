import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DestinasiModule } from './destinasi/destinasi.module';
import { ConfigModule } from '@nestjs/config';
import { AuthController } from './auth/auth.controller';
// import { DestinasiV2Controller } from './destinasi/destinasi-v2.controller';
// import { DestinasiController } from './destinasi/destinasi.controller';

@Module({
  // imports: [DestinasiModule, ConfigModule.forRoot()],
  imports: [DestinasiModule, ConfigModule.forRoot({ isGlobal: true })],
  controllers: [AppController, AuthController],
  providers: [AppService],
})
export class AppModule {}
