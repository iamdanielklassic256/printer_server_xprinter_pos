import { ApiProperty } from '@nestjs/swagger';

export class DistrictCoordinates {
  @ApiProperty()
  latitude: number;

  @ApiProperty()
  longitude: number;
}

export class DistrictStat {
  @ApiProperty()
  district: string;

  @ApiProperty()
  msmeCount: number;

  @ApiProperty()
  coordinates: DistrictCoordinates;
}

export class DistrictStats {
  @ApiProperty({ type: [DistrictStat] })
  data: DistrictStat[];

  @ApiProperty()
  totalDistricts: number;

  @ApiProperty()
  totalMsmes: number;
}
