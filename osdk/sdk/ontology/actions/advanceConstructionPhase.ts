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
    isPhaseComplete: {
      displayName: 'IsPhaseComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseName: {
      displayName: 'PhaseName';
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
    sequenceIndex: {
      displayName: 'SequenceIndex';
      multiplicity: false;
      nullable: false;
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
   * Marks a 4D construction-sequence phase as started or completed, updating actual timestamps.
   */
  export interface Params {
    readonly actualStartDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPhaseComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly plannedEndDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plannedStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sequenceIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a 4D construction-sequence phase as started or completed, updating actual timestamps.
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
 * Marks a 4D construction-sequence phase as started or completed, updating actual timestamps.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [actualStartDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPhaseComplete]
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"timestamp">} [plannedEndDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedStartDate
 * @param {ActionParam.PrimitiveType<"integer">} sequenceIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceConstructionPhase extends ActionDefinition<advanceConstructionPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceConstructionPhase';
    description: 'Marks a 4D construction-sequence phase as started or completed, updating actual timestamps.';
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
