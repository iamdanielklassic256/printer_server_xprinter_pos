import { Injectable } from '@nestjs/common';
import { Stats } from './common/models/stats.model';
import { DistrictStats } from './common/models/district-stats.model';

@Injectable()
export class AppService {
  constructor(
  ) {}

  getHello(): string {
    return 'Welcome to the bds API. Head over to /docs to view the API';
  }

 

}