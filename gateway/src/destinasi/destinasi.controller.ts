import { Controller, Get, Param, Query, Inject, Body, Post, Delete, Patch} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
  ApiBearerAuth,
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';
// import { ApiProperty } from '@nestjs/swagger';



// tambahkan endpoint baru pakai dto
export class CreateDestinasiDto {
  @ApiProperty({ example: 'Pantai Pink' })
  nama: string;

  @ApiProperty({ example: 'Pantai' })
  kategori: string;

  @ApiProperty({ example: 25000 })
  hargaTiket: number;
}


// update methid
export class UpdateDestinasiDto {
  @ApiPropertyOptional({ example: 'Pantai Pink Lombok' })
  nama?: string;

  @ApiPropertyOptional({ example: 'Pantai' })
  kategori?: string;

  @ApiPropertyOptional({ example: 30000 })
  hargaTiket?: number;
}

@ApiTags('destinasi')
@Controller('destinasi')
export class DestinasiController {
  constructor(
    @Inject('DESTINASI_SERVICE') private destinasiClient: ClientProxy,
    @Inject('RESERVASI_SERVICE') private reservasiClient: ClientProxy,
  ) {}

  // method post untuk membuat destinasi baru
  @Post()
@ApiOperation({ summary: 'Tambah destinasi wisata baru (v1)' })
@ApiResponse({ status: 201, description: 'Destinasi berhasil ditambahkan.' })
create(@Body() dto: CreateDestinasiDto) {
  return this.destinasiClient.send('destinasi.create', dto);
}

  // kode baru get 
  @Get()
  @ApiOperation({
    summary: 'Ambil semua data destinasi wisata (v1)',
    description:
      'Mengembalikan daftar destinasi wisata dengan struktur harga tunggal (hargaTiket). Bisa difilter berdasarkan kategori.',
  })
  @ApiQuery({
    name: 'kategori',
    required: false,
    description: 'Filter berdasarkan kategori (contoh: Pantai, Gunung, Taman, Pulau)',
    example: 'Pantai',
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil daftar destinasi wisata.',
  })

// kode lama get
  @Get()
  async findAll(@Query('kategori') kategori?: string) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findAll', { kategori }),
    );
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Ambil detail destinasi berdasarkan ID (v1)',
  })
  @ApiParam({ name: 'id', description: 'ID destinasi wisata', example: 1 })
  @ApiResponse({ status: 200, description: 'Detail destinasi ditemukan.' })
  @ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan.' })
  async findOne(@Param('id') id: number) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findOne', Number(id)),
    );
  }

  @Get(':id/lengkap')
  @ApiOperation({
    summary: 'Ambil detail lengkap destinasi (termasuk ulasan & fasilitas)',
    description:
      'Menggabungkan data destinasi beserta relasi ulasan dan fasilitas terkait.',
  })
  @ApiParam({ name: 'id', description: 'ID destinasi wisata', example: 1 })
  @ApiResponse({ status: 200, description: 'Data lengkap destinasi ditemukan.' })
  @ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan.' })
  async getDestinasiLengkap(@Param('id') id: number) {
    const [destinasi, ulasan] = await Promise.all([
      firstValueFrom(this.destinasiClient.send('destinasi.findOne', Number(id))),
      firstValueFrom(this.reservasiClient.send('ulasan.findByDestinasi', Number(id))),
    ]);
    return { ...destinasi, ulasanTerbaru: ulasan };
  }


  // kode method baru ke 3
  @Patch(':id')
@ApiBearerAuth()
@ApiOperation({ summary: 'Ubah data destinasi wisata (v1)' })
@ApiParam({ name: 'id', description: 'ID destinasi wisata', example: 1 })
@ApiResponse({ status: 200, description: 'Destinasi berhasil diperbarui.' })
@ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan.' })
update(@Param('id') id: string, @Body() dto: UpdateDestinasiDto) {
  return this.destinasiClient.send('destinasi.update', {
    id: Number(id),
    data: dto,
  });
}

@Delete(':id')
@ApiBearerAuth()
@ApiOperation({ summary: 'Hapus destinasi wisata (v1)' })
@ApiParam({ name: 'id', description: 'ID destinasi wisata', example: 1 })
@ApiResponse({ status: 200, description: 'Destinasi berhasil dihapus.' })
@ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan.' })
remove(@Param('id') id: string) {
  return this.destinasiClient.send('destinasi.remove', Number(id));
}
}