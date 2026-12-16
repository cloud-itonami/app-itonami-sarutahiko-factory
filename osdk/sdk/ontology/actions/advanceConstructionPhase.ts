import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceConstructionPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualStartDate: {
      displayName: 'ActualStartDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completionPercent: {
      displayName: 'CompletionPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    phase: {
      displayName: 'Phase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedEndDate: {
      displayName: 'PlannedEndDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plannedStartDate: {
      displayName: 'PlannedStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
  };

  /**
   * Advances the construction order to the next phase, updating the phase field and recording the actual start timestamp.
   */
  export interface Params {
    readonly actualStartDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completionPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderCode: ActionParam.PrimitiveType<'string'>;

    readonly phase: ActionParam.PrimitiveType<'string'>;

    readonly plannedEndDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plannedStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the construction order to the next phase, updating the phase field and recording the actual start timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceConstructionPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceConstructionPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the construction order to the next phase, updating the phase field and recording the actual start timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [actualStartDate]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [completionPercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} orderCode
 * @param {ActionParam.PrimitiveType<"string">} phase
 * @param {ActionParam.PrimitiveType<"timestamp">} [plannedEndDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedStartDate
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceConstructionPhase extends ActionDefinition<advanceConstructionPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceConstructionPhase';
    description: 'Advances the construction order to the next phase, updating the phase field and recording the actual start timestamp.';
    displayName: 'Advance Construction Phase';
    modifiedEntities: {
      ConstructionOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceConstructionPhase.ParamsDefinition;
    rid: 'ri.action.advance-construction-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-construction-phase';

    signatures: advanceConstructionPhase.Signatures;
  };
  apiName: 'advanceConstructionPhase';
  type: 'action';
  unsanitizedApiName: 'advance-construction-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceConstructionPhase: advanceConstructionPhase = {
  apiName: 'advanceConstructionPhase',
  type: 'action',
  unsanitizedApiName: 'advance-construction-phase',
  osdkMetadata: $osdkMetadata,
};
