import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logEngineeringClash {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clashId: {
      displayName: 'ClashId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clashType: {
      displayName: 'ClashType';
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
    elementAref: {
      displayName: 'ElementAref';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    elementBref: {
      displayName: 'ElementBref';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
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
   * Records a newly detected spatial clash between building elements with severity and element references.
   */
  export interface Params {
    readonly clashId: ActionParam.PrimitiveType<'string'>;

    readonly clashType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly elementAref?: ActionParam.PrimitiveType<'string'> | null;

    readonly elementBref?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a newly detected spatial clash between building elements with severity and element references.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logEngineeringClash.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logEngineeringClash.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a newly detected spatial clash between building elements with severity and element references.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} clashId
 * @param {ActionParam.PrimitiveType<"string">} clashType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [elementAref]
 * @param {ActionParam.PrimitiveType<"string">} [elementBref]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logEngineeringClash extends ActionDefinition<logEngineeringClash.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logEngineeringClash';
    description: 'Records a newly detected spatial clash between building elements with severity and element references.';
    displayName: 'Log Engineering Clash';
    modifiedEntities: {
      EngineeringClash: {
        created: true;
        modified: false;
      };
    };
    parameters: logEngineeringClash.ParamsDefinition;
    rid: 'ri.action.log-engineering-clash';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-engineering-clash';

    signatures: logEngineeringClash.Signatures;
  };
  apiName: 'logEngineeringClash';
  type: 'action';
  unsanitizedApiName: 'log-engineering-clash';
  osdkMetadata: typeof $osdkMetadata;
}

export const logEngineeringClash: logEngineeringClash = {
  apiName: 'logEngineeringClash',
  type: 'action',
  unsanitizedApiName: 'log-engineering-clash',
  osdkMetadata: $osdkMetadata,
};
