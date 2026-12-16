import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshGraphProjection {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRefreshedAt: {
      displayName: 'LastRefreshedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lifecycleId: {
      displayName: 'LifecycleId';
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
    projectionId: {
      displayName: 'ProjectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectionName: {
      displayName: 'ProjectionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordCount: {
      displayName: 'RecordCount';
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
    stalenessScore: {
      displayName: 'StalenessScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Triggers a refresh of the graph projection from the latest projector lifecycle output, updating record counts and staleness scores.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRefreshedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lifecycleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly projectionId: ActionParam.PrimitiveType<'string'>;

    readonly projectionName: ActionParam.PrimitiveType<'string'>;

    readonly recordCount: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stalenessScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a refresh of the graph projection from the latest projector lifecycle output, updating record counts and staleness scores.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshGraphProjection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshGraphProjection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a refresh of the graph projection from the latest projector lifecycle output, updating record counts and staleness scores.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRefreshedAt]
 * @param {ActionParam.PrimitiveType<"string">} [lifecycleId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} projectionId
 * @param {ActionParam.PrimitiveType<"string">} projectionName
 * @param {ActionParam.PrimitiveType<"integer">} recordCount
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} stalenessScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshGraphProjection extends ActionDefinition<refreshGraphProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshGraphProjection';
    description: 'Triggers a refresh of the graph projection from the latest projector lifecycle output, updating record counts and staleness scores.';
    displayName: 'Refresh Graph Projection';
    modifiedEntities: {
      GraphProjection: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshGraphProjection.ParamsDefinition;
    rid: 'ri.action.refresh-graph-projection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-graph-projection';

    signatures: refreshGraphProjection.Signatures;
  };
  apiName: 'refreshGraphProjection';
  type: 'action';
  unsanitizedApiName: 'refresh-graph-projection';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshGraphProjection: refreshGraphProjection = {
  apiName: 'refreshGraphProjection',
  type: 'action',
  unsanitizedApiName: 'refresh-graph-projection',
  osdkMetadata: $osdkMetadata,
};
