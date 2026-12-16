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
    buildingType: {
      displayName: 'BuildingType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grossFloorArea: {
      displayName: 'GrossFloorArea';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Marks a factory zone as commissioned and sets the commissionedAt timestamp, making it available for construction and production activities.
   */
  export interface Params {
    readonly buildingType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly commissionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossFloorArea?: ActionParam.PrimitiveType<'double'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneCode: ActionParam.PrimitiveType<'string'>;

    readonly zoneName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a factory zone as commissioned and sets the commissionedAt timestamp, making it available for construction and production activities.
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
 * Marks a factory zone as commissioned and sets the commissionedAt timestamp, making it available for construction and production activities.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildingType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissionedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [grossFloorArea]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zoneCode
 * @param {ActionParam.PrimitiveType<"string">} zoneName
 */
export interface commissionFactoryZone extends ActionDefinition<commissionFactoryZone.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commissionFactoryZone';
    description: 'Marks a factory zone as commissioned and sets the commissionedAt timestamp, making it available for construction and production activities.';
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
