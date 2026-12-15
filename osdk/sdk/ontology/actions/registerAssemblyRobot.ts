import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAssemblyRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    payloadCapacityKg: {
      displayName: 'PayloadCapacityKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    robotCode: {
      displayName: 'RobotCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotName: {
      displayName: 'RobotName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotType: {
      displayName: 'RobotType';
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
   * Registers a new robot into the Sarutahiko plant roster with payload capacity and operational status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMaintenanceAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly payloadCapacityKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly robotCode: ActionParam.PrimitiveType<'string'>;

    readonly robotName: ActionParam.PrimitiveType<'string'>;

    readonly robotType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new robot into the Sarutahiko plant roster with payload capacity and operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAssemblyRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAssemblyRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new robot into the Sarutahiko plant roster with payload capacity and operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceAt]
 * @param {ActionParam.PrimitiveType<"double">} [payloadCapacityKg]
 * @param {ActionParam.PrimitiveType<"string">} robotCode
 * @param {ActionParam.PrimitiveType<"string">} robotName
 * @param {ActionParam.PrimitiveType<"string">} robotType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAssemblyRobot extends ActionDefinition<registerAssemblyRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAssemblyRobot';
    description: 'Registers a new robot into the Sarutahiko plant roster with payload capacity and operational status.';
    displayName: 'Register Assembly Robot';
    modifiedEntities: {
      AssemblyRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAssemblyRobot.ParamsDefinition;
    rid: 'ri.action.register-assembly-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-assembly-robot';

    signatures: registerAssemblyRobot.Signatures;
  };
  apiName: 'registerAssemblyRobot';
  type: 'action';
  unsanitizedApiName: 'register-assembly-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAssemblyRobot: registerAssemblyRobot = {
  apiName: 'registerAssemblyRobot',
  type: 'action',
  unsanitizedApiName: 'register-assembly-robot',
  osdkMetadata: $osdkMetadata,
};
