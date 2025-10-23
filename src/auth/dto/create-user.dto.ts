import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({
    message: 'Le prenom doit etre une chaine de caractere',
  })
  @IsNotEmpty({
    message: 'Le prenom ne doit pas etre vide',
  })
  @ApiProperty({
    example: 'Jeremie',
    description: 'Le prenom de famille de l utilisateur',
    type: String,
  })
  firstName: string;

  @IsString({
    message: 'Le nom doit etre une chaine de caractere',
  })
  @IsNotEmpty({
    message: 'Le nom ne doit pas etre vide',
  })
  @ApiProperty({
    example: 'Nde',
    description: 'Le nom de famille de l utilisateur',
    type: String,
  })
  lastName: string;

  @IsString({
    message: 'Email doit etre une chaine de caractere',
  })
  @IsNotEmpty({
    message: 'Email ne doit pas etre vide',
  })
  @IsEmail({
    blacklisted_chars: '!?#$%^&*(),{}[]<>;\'"`~\\|=+/',
  })
  @ApiProperty({
    example: 'tadjojeremie8@gmail.com',
    description: 'Adresse email de l utilisateur',
    type: String,
  })
  email: string;

  @IsString({
    message: 'Le mot de passe doit etre une chaine de caractere',
  })
  @IsNotEmpty({
    message: 'Le mot de passe est requis pour la creation d un compte',
  })
  @MinLength(8, {
    message: 'Le mot de passe doit contenir au moins 8 caracteres',
  })
  @ApiProperty({
    description: 'Mot de passe de l utilisateur',
    type: String,
  })
  password: string;
}
