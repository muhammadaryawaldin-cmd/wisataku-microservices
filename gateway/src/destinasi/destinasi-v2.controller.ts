import { Controller, Get, Inject, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller({ path: 'destinasi', version: '2' })
export class DestinasiV2Controller {
  constructor(
    @Inject('DESTINASI_SERVICE') private readonly destinasiClient: ClientProxy,
  ) {}

  @Get()
  async findAll(@Query('kategori') kategori?: string) {
    const data = await firstValueFrom(
      this.destinasiClient.send('destinasi.findAll', { kategori }),
    );
    return (data ?? []).map((item: any) => ({
      id: item.id,
      nama: item.nama,
      hargaDewasa: item.hargaTiket ?? 0,
      hargaAnak: item.hargaTiket ? Math.round(item.hargaTiket * 0.5) : 0,
      versi: 'v2',
    }));
  }
}