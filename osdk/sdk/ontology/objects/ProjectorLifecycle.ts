import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PregelGraph } from './PregelGraph.js';
import type { GraphProjection } from './GraphProjection.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProjectorLifecycle {
  export type PropertyKeys =
    | 'checkpointInterval'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'graphId'
    | 'isHealthy'
    | 'lastCheckpoint'
    | 'lifecycleId'
    | 'lifecycleState'
    | 'projectorName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentGraph: $SingleLinkAccessor<PregelGraph>;
    readonly producedProjections: GraphProjection.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckpointInterval'
     */
    readonly checkpointInterval: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GraphId'
     */
    readonly graphId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHealthy'
     */
    readonly isHealthy: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCheckpoint'
     */
    readonly lastCheckpoint: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleId'
     */
    readonly lifecycleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LifecycleState'
     */
    readonly lifecycleState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectorName'
     */
    readonly projectorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProjectorLifecycle, ProjectorLifecycle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProjectorLifecycle.Props = keyof ProjectorLifecycle.Props,
  > = $Osdk.Instance<ProjectorLifecycle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProjectorLifecycle.Props = keyof ProjectorLifecycle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProjectorLifecycle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProjectorLifecycle';
  primaryKeyApiName: 'lifecycleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProjectorLifecycle.ObjectSet;
    props: ProjectorLifecycle.Props;
    linksType: ProjectorLifecycle.Links;
    strictProps: ProjectorLifecycle.StrictProps;
    requiredProps: 'lifecycleId';
    apiName: 'ProjectorLifecycle';
    description: 'Tracks the lifecycle state of a projector that materializes Pregel graph state into queryable views.';
    displayName: 'Projector Lifecycle';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      parentGraph: $ObjectMetadata.Link<PregelGraph, false>;
      producedProjections: $ObjectMetadata.Link<GraphProjection, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lifecycleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckpointInterval'
       */
      checkpointInterval: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GraphId'
       */
      graphId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHealthy'
       */
      isHealthy: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCheckpoint'
       */
      lastCheckpoint: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleId'
       */
      lifecycleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleState'
       */
      lifecycleState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectorName'
       */
      projectorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProjectorLifecycle';
    status: 'ACTIVE';
    titleProperty: 'lifecycleId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProjectorLifecycle = {
  type: 'object',
  apiName: 'ProjectorLifecycle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lifecycleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProjectorLifecycle',
  },
} satisfies ProjectorLifecycle & { internalDoNotUseMetadata: { rid: string } } as ProjectorLifecycle;
