import { IsDefined, IsPhoneNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { E_PHONE_INVALID } from '../constants/exceptions';

export class SendOtpToPhoneDto {
  @ApiProperty()
  @IsDefined({ message: E_PHONE_INVALID })
  @IsPhoneNumber(undefined, { message: E_PHONE_INVALID })
  readonly phone: string;
}
