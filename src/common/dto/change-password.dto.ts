import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  MinLength,
  MaxLength,
  Matches,
  IsDefined
} from 'class-validator';
import { E_PASSWORD_COMPLEXITY, E_PASSWORD_INVALID, E_PASSWORD_TOO_LONG, E_PASSWORD_TOO_SHORT } from 'src/common/constants/exceptions';

export class ChangePasswordDto {
  @IsString({ message: E_PASSWORD_INVALID })
  @IsDefined({ message: E_PASSWORD_INVALID })
  @MinLength(5, { message: E_PASSWORD_TOO_SHORT })
  @MaxLength(50, { message: E_PASSWORD_TOO_LONG })
  @ApiProperty()
  oldPassword: string;

  @IsString({ message: E_PASSWORD_INVALID })
  @IsDefined({ message: E_PASSWORD_INVALID })
  @MinLength(6, { message: E_PASSWORD_TOO_SHORT })
  @MaxLength(50, { message: E_PASSWORD_TOO_LONG })
  @ApiProperty()
  newPassword: string;
}
