import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreatePositionDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';

@Injectable()
export class PositionService {
  constructor(private readonly prisma: PrismaService) {}

  // 🧩 Récupérer toutes les positions
  async getAllPositions() {
    return this.prisma.position.findMany();
  }

  // 🔎 Récupérer une seule position par ID
  async getOnePosition(id: number) {
    const position = await this.prisma.position.findUnique({
      where: { id },
    });

    if (!position) {
      throw new NotFoundException(`Position with ID ${id} not found`);
    }

    return position;
  }

  // ➕ Créer une nouvelle position
  async createPosition(data: CreatePositionDto) {
    // Vérifie si un poste du même nom existe déjà
    const positionExist = await this.prisma.position.findFirst({
      where: { name: data.name }, // <-- findFirst à la place de findUnique
    });

    if (positionExist) {
      throw new BadRequestException(
        `Position with name "${data.name}" already exists`,
      );
    }

    // Création
    return this.prisma.position.create({
      data,
    });
  }

  async updatePosition(id: number, data: UpdatePositionDto) {
    // Vérifie si la position à mettre à jour existe
    const position = await this.prisma.position.findUnique({
      where: { id },
    });

    if (!position) {
      throw new NotFoundException(`Position with ID ${id} not found`);
    }

    return this.prisma.position.update({
      where: { id },
      data,
    });
  }

  async deletePosition(id: number) {
    // Vérifie si la position à supprimer existe
    const position = await this.prisma.position.findUnique({
      where: { id },
    });

    if (!position) {
      throw new NotFoundException(`Position with ID ${id} not found`);
    }

    return this.prisma.position.delete({
      where: { id },
    });
  }
}
