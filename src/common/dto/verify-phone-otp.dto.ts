import { IsDefined, IsNumber, IsPhoneNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import {
  E_OTP_INVALID,
  E_OTP_REQUIRED,
  E_PHONE_INVALID,
} from '../constants/exceptions';

export class VerifyPhoneOtpDto {
  @ApiProperty()
  @IsDefined({ message: E_PHONE_INVALID })
  @IsPhoneNumber(undefined, { message: E_PHONE_INVALID })
  phone: string;

  @ApiProperty()
  @IsDefined({ message: E_OTP_REQUIRED })
  @IsNumber(undefined, { message: E_OTP_INVALID })
  otp: number;
}
