import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateProductionOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cabConfiguration: {
      displayName: 'CabConfiguration';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chassisSpec: {
      displayName: 'ChassisSpec';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    orderNumber: {
      displayName: 'OrderNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetCompletionDate: {
      displayName: 'TargetCompletionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    truckVin: {
      displayName: 'TruckVin';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Creates a new production order for a Sarutahiko Class-8 cargo truck with chassis and cab specifications.
   */
  export interface Params {
    readonly cabConfiguration?: ActionParam.PrimitiveType<'string'> | null;

    readonly chassisSpec: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderNumber: ActionParam.PrimitiveType<'string'>;

    readonly priorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetCompletionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly truckVin: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new production order for a Sarutahiko Class-8 cargo truck with chassis and cab specifications.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateProductionOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateProductionOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new production order for a Sarutahiko Class-8 cargo truck with chassis and cab specifications.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cabConfiguration]
 * @param {ActionParam.PrimitiveType<"string">} chassisSpec
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} orderNumber
 * @param {ActionParam.PrimitiveType<"integer">} [priorityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [targetCompletionDate]
 * @param {ActionParam.PrimitiveType<"string">} truckVin
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateProductionOrder extends ActionDefinition<initiateProductionOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateProductionOrder';
    description: 'Creates a new production order for a Sarutahiko Class-8 cargo truck with chassis and cab specifications.';
    displayName: 'Initiate Production Order';
    modifiedEntities: {
      ProductionOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateProductionOrder.ParamsDefinition;
    rid: 'ri.action.initiate-production-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-production-order';

    signatures: initiateProductionOrder.Signatures;
  };
  apiName: 'initiateProductionOrder';
  type: 'action';
  unsanitizedApiName: 'initiate-production-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateProductionOrder: initiateProductionOrder = {
  apiName: 'initiateProductionOrder',
  type: 'action',
  unsanitizedApiName: 'initiate-production-order',
  osdkMetadata: $osdkMetadata,
};
