import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length, IsOptional } from 'class-validator';

export class UpdatePositionDto {
  @IsString({ message: 'Name must be a string' })
  @Length(5, 50, { message: 'Name must be between 3 and 50 characters' })
  @IsOptional()
  @ApiProperty({
    example: 'change le nom',
    description: 'poste mis a jour',
    minLength: 3,
    maxLength: 50,
    required: true,
  })
  name: string;
}
