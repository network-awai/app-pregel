import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceProjectorLifecycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkpointInterval: {
      displayName: 'CheckpointInterval';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    graphId: {
      displayName: 'GraphId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCheckpoint: {
      displayName: 'LastCheckpoint';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lifecycleId: {
      displayName: 'LifecycleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lifecycleState: {
      displayName: 'LifecycleState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectorName: {
      displayName: 'ProjectorName';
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
   * Transitions the projector lifecycle to the next state (e.g., from initialized to running).
   */
  export interface Params {
    readonly checkpointInterval: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCheckpoint?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lifecycleId: ActionParam.PrimitiveType<'string'>;

    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly projectorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the projector lifecycle to the next state (e.g., from initialized to running).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceProjectorLifecycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceProjectorLifecycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the projector lifecycle to the next state (e.g., from initialized to running).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} checkpointInterval
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [graphId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCheckpoint]
 * @param {ActionParam.PrimitiveType<"string">} lifecycleId
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.PrimitiveType<"string">} projectorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceProjectorLifecycle extends ActionDefinition<advanceProjectorLifecycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceProjectorLifecycle';
    description: 'Transitions the projector lifecycle to the next state (e.g., from initialized to running).';
    displayName: 'Advance Projector Lifecycle';
    modifiedEntities: {
      ProjectorLifecycle: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceProjectorLifecycle.ParamsDefinition;
    rid: 'ri.action.advance-projector-lifecycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-projector-lifecycle';

    signatures: advanceProjectorLifecycle.Signatures;
  };
  apiName: 'advanceProjectorLifecycle';
  type: 'action';
  unsanitizedApiName: 'advance-projector-lifecycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceProjectorLifecycle: advanceProjectorLifecycle = {
  apiName: 'advanceProjectorLifecycle',
  type: 'action',
  unsanitizedApiName: 'advance-projector-lifecycle',
  osdkMetadata: $osdkMetadata,
};
