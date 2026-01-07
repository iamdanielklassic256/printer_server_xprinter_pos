import { IsDefined, IsEmail, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import {
  E_EMAIL_INVALID,
  E_OTP_INVALID,
  E_OTP_REQUIRED,
} from '../constants/exceptions';

export class VerifyEmailOtpDto {
  @ApiProperty()
  @IsDefined({ message: E_EMAIL_INVALID })
  @IsEmail({ message: E_EMAIL_INVALID })
  email: string;

  @ApiProperty()
  @IsDefined({ message: E_OTP_REQUIRED })
  @IsNumber(undefined, { message: E_OTP_INVALID })
  otp: number;
}
