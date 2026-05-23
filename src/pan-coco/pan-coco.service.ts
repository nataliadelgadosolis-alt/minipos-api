import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePanCocoDto } from './dto/create-pan-coco.dto';
import { UpdatePanCocoDto } from './dto/update-pan-coco.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PanCocoService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePanCocoDto) {
    return this.prisma.pan_coco.create({
      data: {
        fullName: dto.fullName,
        description: dto.description,
        price: dto.price,
      },
    });
  }

  async findAll() {
    return this.prisma.pan_coco.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const panCoco = await this.prisma.pan_coco.findUnique({
      where: { id },
    });

    if (!panCoco) {
      throw new NotFoundException(`PanCoco with id ${id} not found`);
    }

    return panCoco;
  }

  async update(id: number, updatePanCocoDto: UpdatePanCocoDto) {
    await this.findOne(id); // Verifica que exista

    return this.prisma.pan_coco.update({
      where: { id },
      data: updatePanCocoDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id); // Verifica que exista

    return this.prisma.pan_coco.delete({
      where: { id },
    });
  }
}