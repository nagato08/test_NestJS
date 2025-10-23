import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateTeam } from './dto/create-team.dto';
import { UpdateTeam } from './dto/update-team.dto';

@Injectable()
export class TeamService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllTeams() {
    return this.prisma.team.findMany();
  }

  async getTeamById(id: number) {
    return this.prisma.team.findUnique({
      where: { id },
    });
  }

  async deleteTeam(id: number) {
    return this.prisma.team.delete({
      where: { id },
    });
  }

  async createTeam(data: CreateTeam) {
    return this.prisma.team.create({
      data,
    });
  }

  async updateTeam(id: number, data: UpdateTeam) {
    return this.prisma.team.update({
      where: { id },
      data,
    });
  }
}
