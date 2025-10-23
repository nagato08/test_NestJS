import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';

export class UpdatePlayerDto {
  @ApiProperty({
    example: 'Lionel',
    description: 'Le prenom du joueur',
    type: String,
  })
  @IsString()
  @IsOptional()
  firstName: string;

  @ApiProperty({
    example: 'Mauricel',
    description: 'Le nom du joueur',
    type: String,
  })
  @IsString()
  @IsOptional()
  lastName: string;

  @ApiProperty({
    example: 1,
    description: "L'id de l'equipe du joueur",
    type: Number,
  })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  teamId: number;

  @ApiProperty({
    example: 1,
    description: "L'id du poste du joueur",
    type: Number,
  })
  @IsPositive()
  @IsNumber()
  @IsOptional()
  positionId: number;
}
