import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commissionFactoryZone {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ceilingHeightM: {
      displayName: 'CeilingHeightM';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    commissionedAt: {
      displayName: 'CommissionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floorAreaSqM: {
      displayName: 'FloorAreaSqM';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    zoneCode: {
      displayName: 'ZoneCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    zoneName: {
      displayName: 'ZoneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets a factory zone to operational status and records the commissioning timestamp.
   */
  export interface Params {
    readonly ceilingHeightM?: ActionParam.PrimitiveType<'double'> | null;

    readonly commissionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorAreaSqM: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneCode: ActionParam.PrimitiveType<'string'>;

    readonly zoneName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a factory zone to operational status and records the commissioning timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commissionFactoryZone.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commissionFactoryZone.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a factory zone to operational status and records the commissioning timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [ceilingHeightM]
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissionedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} floorAreaSqM
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zoneCode
 * @param {ActionParam.PrimitiveType<"string">} zoneName
 */
export interface commissionFactoryZone extends ActionDefinition<commissionFactoryZone.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commissionFactoryZone';
    description: 'Sets a factory zone to operational status and records the commissioning timestamp.';
    displayName: 'Commission Factory Zone';
    modifiedEntities: {
      FactoryZone: {
        created: true;
        modified: false;
      };
    };
    parameters: commissionFactoryZone.ParamsDefinition;
    rid: 'ri.action.commission-factory-zone';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commission-factory-zone';

    signatures: commissionFactoryZone.Signatures;
  };
  apiName: 'commissionFactoryZone';
  type: 'action';
  unsanitizedApiName: 'commission-factory-zone';
  osdkMetadata: typeof $osdkMetadata;
}

export const commissionFactoryZone: commissionFactoryZone = {
  apiName: 'commissionFactoryZone',
  type: 'action',
  unsanitizedApiName: 'commission-factory-zone',
  osdkMetadata: $osdkMetadata,
};
