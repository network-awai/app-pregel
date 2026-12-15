import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace WasmPublication {
  export type PropertyKeys =
    | 'artifactName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublished'
    | 'provenanceHash'
    | 'publicationId'
    | 'publishedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'version';

  export interface Links {
    readonly backsProjections: GraphProjection.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactName'
     */
    readonly artifactName: $PropType['string'] | undefined;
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
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceHash'
     */
    readonly provenanceHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationId'
     */
    readonly publicationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'Version'
     */
    readonly version: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WasmPublication, WasmPublication.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasmPublication.Props = keyof WasmPublication.Props,
  > = $Osdk.Instance<WasmPublication, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasmPublication.Props = keyof WasmPublication.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WasmPublication extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WasmPublication';
  primaryKeyApiName: 'publicationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WasmPublication.ObjectSet;
    props: WasmPublication.Props;
    linksType: WasmPublication.Links;
    strictProps: WasmPublication.StrictProps;
    requiredProps: 'publicationId';
    apiName: 'WasmPublication';
    description: 'A published WebAssembly module artifact used for Pregel HITL computation in the browser or edge runtime.';
    displayName: 'WASM Publication';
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
      backsProjections: $ObjectMetadata.Link<GraphProjection, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'publicationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactName'
       */
      artifactName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceHash'
       */
      provenanceHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationId'
       */
      publicationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'Version'
       */
      version: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WasmPublication';
    status: 'ACTIVE';
    titleProperty: 'publicationId';
    type: 'object';
    visibility: undefined;
  };
}

export const WasmPublication = {
  type: 'object',
  apiName: 'WasmPublication',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'publicationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WasmPublication',
  },
} satisfies WasmPublication & { internalDoNotUseMetadata: { rid: string } } as WasmPublication;
