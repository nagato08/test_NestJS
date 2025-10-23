import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsPositive, IsString } from 'class-validator';

export class CreatePlayerDto {
  @ApiProperty({
    example: 'Lionel',
    description: 'Le prenom du joueur',
    type: String,
  })
  @IsString()
  firstName: string;

  @ApiProperty({
    example: 'Mauricel',
    description: 'Le nom du joueur',
    type: String,
  })
  @IsString()
  lastName: string;

  @ApiProperty({
    example: 1,
    description: "L'id de l'equipe du joueur",
    type: Number,
  })
  @IsNumber()
  @IsPositive()
  teamId: number;

  @ApiProperty({
    example: 1,
    description: "L'id du poste du joueur",
    type: Number,
  })
  @IsPositive()
  @IsNumber()
  positionId: number;
}
