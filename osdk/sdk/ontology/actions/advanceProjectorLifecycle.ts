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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastPhaseChangeAt: {
      displayName: 'LastPhaseChangeAt';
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
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    projectorName: {
      displayName: 'ProjectorName';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Transitions the projector lifecycle to the next phase (INITIALIZING → RUNNING → PAUSED → DRAINING → TERMINATED).
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkpointInterval: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastPhaseChangeAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lifecycleId: ActionParam.PrimitiveType<'string'>;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly projectorName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the projector lifecycle to the next phase (INITIALIZING → RUNNING → PAUSED → DRAINING → TERMINATED).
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
 * Transitions the projector lifecycle to the next phase (INITIALIZING → RUNNING → PAUSED → DRAINING → TERMINATED).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} checkpointInterval
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPhaseChangeAt]
 * @param {ActionParam.PrimitiveType<"string">} lifecycleId
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} projectorName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceProjectorLifecycle extends ActionDefinition<advanceProjectorLifecycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceProjectorLifecycle';
    description: 'Transitions the projector lifecycle to the next phase (INITIALIZING → RUNNING → PAUSED → DRAINING → TERMINATED).';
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
