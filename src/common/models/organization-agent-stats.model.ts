import { ApiProperty } from '@nestjs/swagger';

type AgentData = {
  beneficiaryId: string;
  month: number;
  year: number;
};

type ActivityData = {
  beneficiariesCreated: AgentData[];
  trainingsConfirmed: AgentData[];
  packagesConfirmed: AgentData[];
  formsEntered: AgentData[];
};

export type CompiledActivityData = {
  beneficiariesCreated: {
    beneficiaryId: string;
    month: number;
    year: number;
}[];
trainingsConfirmed: {
    beneficiaryId: string;
    month: number;
    year: number;
}[];
packagesConfirmed: {
    beneficiaryId: string;
    month: number;
    year: number;
}[];
formsEntered: {
    beneficiaryId: string;
    month: number;
    year: number;
}[];
}



export class OrganizationAgentStats {
  @ApiProperty()
  numberOfBeneficiaries: number;

  @ApiProperty()
  numberOfTrainings: number;

  @ApiProperty()
  numberOfPackages: number;

  @ApiProperty()
  numberOfAssociations: number;

  @ApiProperty()
  numberOfForms: number;

  @ApiProperty()
  numberOfAssignedTrainings: number;

  @ApiProperty()
  numberOfAssignedPackages: number;

  @ApiProperty()
  numberOfAssignedForms: number;

  @ApiProperty()
  agentActivityGraph: ActivityData;
}

export class OrganizationAgentEvents {
  @ApiProperty()
  beneficiaryId: string;

  @ApiProperty()
  startDate: Date;

  @ApiProperty()
  endDate: Date;

  @ApiProperty({ required: false })
  formName?: string;

  @ApiProperty({ required: false })
  packageName?: string;

  @ApiProperty({ required: false })
  trainingName?: string;

  @ApiProperty()
  type: string;
}
