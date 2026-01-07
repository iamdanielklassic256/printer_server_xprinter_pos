import {
  IsDefined,
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import {
  E_EMAIL_INVALID,
  E_EMAIL_REQUIRED,
  E_PASSWORD_INVALID,
  E_PASSWORD_TOKEN_INVALID,
  E_PASSWORD_TOO_LONG,
  E_PASSWORD_TOO_SHORT,
} from '../constants/exceptions';

export class UpdatePasswordWithTokenDto {
  @IsEmail({ message: E_EMAIL_INVALID })
  @IsDefined({ message: E_EMAIL_REQUIRED })
  @IsNotEmpty({ message: E_EMAIL_REQUIRED })
  @ApiProperty()
  readonly email: string;

  @IsString({ message: E_PASSWORD_INVALID })
  @IsDefined({ message: E_PASSWORD_INVALID })
  @MinLength(6, { message: E_PASSWORD_TOO_SHORT })
  @MaxLength(50, { message: E_PASSWORD_TOO_LONG })
  @ApiProperty()
  readonly password: string;

  @IsString({ message: E_PASSWORD_TOKEN_INVALID })
  @IsDefined({ message: E_PASSWORD_TOKEN_INVALID })
  @IsNotEmpty({ message: E_PASSWORD_TOKEN_INVALID })
  @ApiProperty()
  passwordUpdateToken: string;
}
