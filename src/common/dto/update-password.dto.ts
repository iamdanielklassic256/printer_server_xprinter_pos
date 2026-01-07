import { IsDefined, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import {
  E_PASSWORD_INVALID,
  E_PASSWORD_TOO_LONG,
  E_PASSWORD_TOO_SHORT,
} from '../constants/exceptions';

export class UpdatePasswordDto {
  @IsString({ message: E_PASSWORD_INVALID })
  @IsDefined({ message: E_PASSWORD_INVALID })
  @MinLength(6, { message: E_PASSWORD_TOO_SHORT })
  @MaxLength(50, { message: E_PASSWORD_TOO_LONG })
  @ApiProperty()
  readonly newPassword: string;

  @IsString({ message: E_PASSWORD_INVALID })
  @IsDefined({ message: E_PASSWORD_INVALID })
  @MinLength(6, { message: E_PASSWORD_TOO_SHORT })
  @MaxLength(50, { message: E_PASSWORD_TOO_LONG })
  @ApiProperty()
  readonly currentPassword: string;
}
