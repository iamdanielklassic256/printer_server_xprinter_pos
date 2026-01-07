import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class LatLng {
  @IsNumber()
  @ApiProperty()
  lat: number;

  @IsNumber()
  @ApiProperty()
  lng: number;
}
