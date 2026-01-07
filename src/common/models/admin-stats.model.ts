/* eslint-disable prettier/prettier */
import { ApiProperty } from '@nestjs/swagger';

export class AdminStats {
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
  numberOfOrganizations: number;

  @ApiProperty()
  numberOfOrganizationApplications: number;

  @ApiProperty()
  numberOfForms: number;

  @ApiProperty()
  numberOfAssociations: number;

  /*  @ApiProperty()
  averageAssessmentPerformance: number;

  @ApiProperty()
  numberOfCompletedAssessments: number;

  @ApiProperty()
  percentageOfAssessmentSuccess: number;*/
}
