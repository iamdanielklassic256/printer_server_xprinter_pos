import { EntityNameEnum } from '../enums/entity-name.enum';

export class JwtTokenPayloadModel {
  sub: string; // I'd of the user or the main-dashboard
  entityName: EntityNameEnum; // user | main-dashboard
}
