import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { DestinasiService } from './destinasi.service';

@Controller()
export class DestinasiController {
  constructor(private readonly destinasiService: DestinasiService) {}

  @MessagePattern('destinasi.findAll')
  findAll(@Payload() data: { kategori?: string }) {
    return this.destinasiService.findAll(data?.kategori);
  }

  @MessagePattern('destinasi.findOne')
  findOne(@Payload() id: number) {
    return this.destinasiService.findOne(Number(id));
  }

  @MessagePattern('destinasi.create')
create(
  @Payload() data: { nama: string; kategori: string; hargaTiket: number },
) {
  return this.destinasiService.create(data);
}

@MessagePattern('destinasi.update')
update(
  @Payload()
  payload: {
    id: number;
    data: { nama?: string; kategori?: string; hargaTiket?: number };
  },
) {
  return this.destinasiService.update(Number(payload.id), payload.data);
}

@MessagePattern('destinasi.remove')
remove(@Payload() id: number) {
  return this.destinasiService.remove(Number(id));
}
}