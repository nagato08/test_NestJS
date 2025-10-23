import { IsString, MinLength, Length, IsOptional } from 'class-validator';

export class UpdateTeam {
  @IsString({ message: 'Name must be a string' })
  @Length(3, 50, { message: 'Name must be between 3 and 50 characters' })
  @IsOptional()
  name: string;

  @IsString()
  @MinLength(3)
  @IsOptional()
  country: string;
}
