import { ApiProperty } from '@nestjs/swagger';

export class PasswordRecoveryToken {
  @ApiProperty()
  readonly email: string;

  @ApiProperty()
  passwordUpdateToken: string;
}
