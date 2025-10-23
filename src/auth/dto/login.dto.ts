import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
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
