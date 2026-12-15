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
    isStale: {
      displayName: 'IsStale';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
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
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordCount: {
      displayName: 'RecordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    stalenessSeconds: {
      displayName: 'StalenessSeconds';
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
   * Triggers a refresh of the graph projection to incorporate the latest Pregel computation state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStale?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lifecycleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly projectionId: ActionParam.PrimitiveType<'string'>;

    readonly projectionName: ActionParam.PrimitiveType<'string'>;

    readonly publicationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordCount: ActionParam.PrimitiveType<'integer'>;

    readonly stalenessSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a refresh of the graph projection to incorporate the latest Pregel computation state.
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
 * Triggers a refresh of the graph projection to incorporate the latest Pregel computation state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [lifecycleId]
 * @param {ActionParam.PrimitiveType<"string">} projectionId
 * @param {ActionParam.PrimitiveType<"string">} projectionName
 * @param {ActionParam.PrimitiveType<"string">} [publicationId]
 * @param {ActionParam.PrimitiveType<"integer">} recordCount
 * @param {ActionParam.PrimitiveType<"integer">} stalenessSeconds
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshGraphProjection extends ActionDefinition<refreshGraphProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshGraphProjection';
    description: 'Triggers a refresh of the graph projection to incorporate the latest Pregel computation state.';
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
