import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { TeamService } from './team.service';
import { CreateTeam } from './dto/create-team.dto';
import { UpdateTeam } from './dto/update-team.dto';

@Controller('team')
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Get('/all')
  getAllTeams() {
    return this.teamService.getAllTeams();
  }

  @Get('/:id')
  getTeamById(@Param('id', ParseIntPipe) id: number) {
    return this.teamService.getTeamById(id);
  }

  @Delete('/:id')
  deleteTeam(@Param('id', ParseIntPipe) id: number) {
    return this.teamService.deleteTeam(id);
  }

  @Post('/create')
  createTeam(@Body() data: CreateTeam) {
    return this.teamService.createTeam(data);
  }

  @Put('/:id')
  updateTeam(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateTeam) {
    return this.teamService.updateTeam(id, data);
  }
}
