import { IsDefined, IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { E_EMAIL_INVALID } from '../constants/exceptions';

export class SendOtpToEmailDto {
  @ApiProperty()
  @IsDefined({ message: E_EMAIL_INVALID })
  @IsEmail({ message: E_EMAIL_INVALID })
  readonly email: string;
}
