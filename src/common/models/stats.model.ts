import { ApiProperty } from '@nestjs/swagger';

export class Stats {
  @ApiProperty()
  totalBdsProviders: number;

  @ApiProperty()
  totalMsmes: number;

  @ApiProperty()
  totalReports: number;

  @ApiProperty()
  totalMsmeApplications: number;

  @ApiProperty()
  totalBdsProviderApplications: number;
}
