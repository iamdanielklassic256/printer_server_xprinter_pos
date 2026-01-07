import { ApiProperty } from '@nestjs/swagger';

export class OrganizationAdminStats {
  @ApiProperty()
  numberOfBeneficiaries: number;

  @ApiProperty()
  numberOfTrainings: number;

  @ApiProperty()
  numberOfPackages: number;

  @ApiProperty()
  numberOfAgents: number;

  @ApiProperty()
  numberOfAssessments: number;

  @ApiProperty()
  numberOfBeneficiariesWithCards: number;

  @ApiProperty()
  numberOfForms: number;

  @ApiProperty()
  numberOfAssociations: number;

  @ApiProperty()
  numberOfPackageDeliveries: number;
}
