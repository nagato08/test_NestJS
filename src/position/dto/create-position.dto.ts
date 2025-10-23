import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class CreatePositionDto {
  @IsString({ message: 'Le nom doit etre une chaine de caractere' })
  @Length(5, 50, { message: 'Le nom doit etre compris entre 5 et 50 lettres' })
  @ApiProperty({
    example: 'Buteur',
    description: 'Le nom du poste',
    minLength: 3,
    maxLength: 50,
    required: true,
  })
  name: string;
}
