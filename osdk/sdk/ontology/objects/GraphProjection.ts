import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProjectorLifecycle } from './ProjectorLifecycle.js';
import type { TriageSession } from './TriageSession.js';
import type { WasmPublication } from './WasmPublication.js';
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

export namespace GraphProjection {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isStale'
    | 'lastUpdated'
    | 'lifecycleId'
    | 'projectionId'
    | 'projectionName'
    | 'publicationId'
    | 'recordCount'
    | 'stalenessSeconds'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceProjector: $SingleLinkAccessor<ProjectorLifecycle>;
    readonly supportingPublication: $SingleLinkAccessor<WasmPublication>;
    readonly triageSessions: TriageSession.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IsStale'
     */
    readonly isStale: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleId'
     */
    readonly lifecycleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectionId'
     */
    readonly projectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProjectionName'
     */
    readonly projectionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationId'
     */
    readonly publicationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordCount'
     */
    readonly recordCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StalenessSeconds'
     */
    readonly stalenessSeconds: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GraphProjection, GraphProjection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GraphProjection.Props = keyof GraphProjection.Props,
  > = $Osdk.Instance<GraphProjection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GraphProjection.Props = keyof GraphProjection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GraphProjection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GraphProjection';
  primaryKeyApiName: 'projectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GraphProjection.ObjectSet;
    props: GraphProjection.Props;
    linksType: GraphProjection.Links;
    strictProps: GraphProjection.StrictProps;
    requiredProps: 'projectionId';
    apiName: 'GraphProjection';
    description: 'A materialized projection of Pregel graph state used for triage and outlook analysis.';
    displayName: 'Graph Projection';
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
      sourceProjector: $ObjectMetadata.Link<ProjectorLifecycle, false>;
      supportingPublication: $ObjectMetadata.Link<WasmPublication, false>;
      triageSessions: $ObjectMetadata.Link<TriageSession, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'projectionId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsStale'
       */
      isStale: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleId'
       */
      lifecycleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectionId'
       */
      projectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectionName'
       */
      projectionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationId'
       */
      publicationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordCount'
       */
      recordCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StalenessSeconds'
       */
      stalenessSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.GraphProjection';
    status: 'ACTIVE';
    titleProperty: 'projectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const GraphProjection = {
  type: 'object',
  apiName: 'GraphProjection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'projectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GraphProjection',
  },
} satisfies GraphProjection & { internalDoNotUseMetadata: { rid: string } } as GraphProjection;
