import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, Length } from 'class-validator';

export class CreateTeam {
  @IsString({ message: 'Name must be a string' })
  @Length(3, 50, { message: 'Name must be between 3 and 50 characters' })
  @ApiProperty({
    example: 'FC Barcelona',
    description: "Le nom de l'equipe",
    minLength: 3,
    maxLength: 50,
    required: true,
  })
  name: string;

  @IsString()
  @MinLength(3)
  @ApiProperty({
    example: 'Espagne',
    description: "Le pays de l'equipe",
    minLength: 3,
    maxLength: 50,
    required: true,
  })
  country: string;
}
