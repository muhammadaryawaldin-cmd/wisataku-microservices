import { Controller, Get, Inject, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
// import { ApiTags } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';


@ApiTags('DestinasiV2') 
@Controller({ path: 'destinasi', version: '2' })
export class DestinasiV2Controller {
  constructor(
    @Inject('DESTINASI_SERVICE') private readonly destinasiClient: ClientProxy,
  ) {}

  //  kode 2
  @Get()
  @ApiOperation({
    summary: 'Ambil semua data destinasi wisata (v2)',
    description:
      'Mengembalikan daftar destinasi dengan struktur harga terbaru (hargaDewasa & hargaAnak) serta field versi.',
  })
  @ApiQuery({
    name: 'kategori',
    required: false,
    description: 'Filter berdasarkan kategori (contoh: Pantai, Gunung, Taman, Pulau)',
    example: 'Gunung',
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil daftar destinasi wisata versi 2.',
  })

  // kode 1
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