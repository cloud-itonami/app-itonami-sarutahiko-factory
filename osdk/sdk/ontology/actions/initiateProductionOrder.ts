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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    initiatedAt: {
      displayName: 'InitiatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderCode: {
      displayName: 'OrderCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetCompletionDate: {
      displayName: 'TargetCompletionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    truckModel: {
      displayName: 'TruckModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitsCompleted: {
      displayName: 'UnitsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Creates or activates a production order for a specified quantity of Sarutahiko Class-8 cargo trucks, setting the initiatedAt timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderCode: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetCompletionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly truckModel: ActionParam.PrimitiveType<'string'>;

    readonly unitsCompleted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or activates a production order for a specified quantity of Sarutahiko Class-8 cargo trucks, setting the initiatedAt timestamp.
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
 * Creates or activates a production order for a specified quantity of Sarutahiko Class-8 cargo trucks, setting the initiatedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [initiatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} orderCode
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [targetCompletionDate]
 * @param {ActionParam.PrimitiveType<"string">} truckModel
 * @param {ActionParam.PrimitiveType<"integer">} [unitsCompleted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateProductionOrder extends ActionDefinition<initiateProductionOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateProductionOrder';
    description: 'Creates or activates a production order for a specified quantity of Sarutahiko Class-8 cargo trucks, setting the initiatedAt timestamp.';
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
