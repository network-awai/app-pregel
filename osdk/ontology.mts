import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-pregel under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPregelGraph = defineObject({
  apiName: "PregelGraph",
  displayName: "Pregel Graph",
  pluralDisplayName: "Pregel Graphs",
  description: "A Pregel computation graph definition used for distributed vertex-synchronous processing across the network.",
  primaryKeyPropertyApiName: "graphId",
  titlePropertyApiName: "graphId",
  implementsInterfaces: interfaceMapping,
  properties: {
    graphId: str(),
    graphName: str(),
    vertexCount: int(),
    edgeCount: int(),
    isActive: bool(),
    lastModified: ts(),
    nodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProjectorLifecycle = defineObject({
  apiName: "ProjectorLifecycle",
  displayName: "Projector Lifecycle",
  pluralDisplayName: "Projector Lifecycles",
  description: "Tracks the lifecycle state of a projector that materializes Pregel graph state into queryable views.",
  primaryKeyPropertyApiName: "lifecycleId",
  titlePropertyApiName: "lifecycleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lifecycleId: str(),
    projectorName: str(),
    lifecycleState: str(),
    checkpointInterval: int(),
    lastCheckpoint: ts(),
    isHealthy: bool(),
    graphId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageSession = defineObject({
  apiName: "TriageSession",
  displayName: "Triage Session",
  pluralDisplayName: "Triage Sessions",
  description: "A human-in-the-loop triage session where operators review and adjudicate graph computation results.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    operatorId: str(),
    sessionStatus: str(),
    itemsReviewed: int(),
    startedAt: ts(),
    resolvedAt: ts(),
    projectionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoNode = defineObject({
  apiName: "MurakumoNode",
  displayName: "Murakumo Node",
  pluralDisplayName: "Murakumo Nodes",
  description: "A compute node in the Murakumo distributed network that executes Pregel graph partitions.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeName: str(),
    cpuCapacity: dbl(),
    memoryCapacityMb: int(),
    isOnline: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmPublication = defineObject({
  apiName: "WasmPublication",
  displayName: "WASM Publication",
  pluralDisplayName: "WASM Publications",
  description: "A published WebAssembly module artifact used for Pregel HITL computation in the browser or edge runtime.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    artifactName: str(),
    version: str(),
    provenanceHash: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphProjection = defineObject({
  apiName: "GraphProjection",
  displayName: "Graph Projection",
  pluralDisplayName: "Graph Projections",
  description: "A materialized projection of Pregel graph state used for triage and outlook analysis.",
  primaryKeyPropertyApiName: "projectionId",
  titlePropertyApiName: "projectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    projectionId: str(),
    projectionName: str(),
    recordCount: int(),
    stalenessSeconds: int(),
    isStale: bool(),
    lastUpdated: ts(),
    lifecycleId: str(),
    publicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGraphHasProjector = defineLink({
  apiName: "graphHasProjector",
  one: {
    object: objPregelGraph,
    metadata: {
      apiName: "projectorLifecycles",
      displayName: "projectorLifecycles",
      pluralDisplayName: "projectorLifecycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectorLifecycle,
    metadata: {
      apiName: "parentGraph",
      displayName: "parentGraph",
      pluralDisplayName: "parentGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkProjectorProducesProjection = defineLink({
  apiName: "projectorProducesProjection",
  one: {
    object: objProjectorLifecycle,
    metadata: {
      apiName: "producedProjections",
      displayName: "producedProjections",
      pluralDisplayName: "producedProjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphProjection,
    metadata: {
      apiName: "sourceProjector",
      displayName: "sourceProjector",
      pluralDisplayName: "sourceProjector",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lifecycleId",
});

export const linkProjectionFeedsTriage = defineLink({
  apiName: "projectionFeedsTriage",
  one: {
    object: objGraphProjection,
    metadata: {
      apiName: "triageSessions",
      displayName: "triageSessions",
      pluralDisplayName: "triageSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriageSession,
    metadata: {
      apiName: "sourceProjection",
      displayName: "sourceProjection",
      pluralDisplayName: "sourceProjection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "projectionId",
});

export const linkNodeExecutesGraph = defineLink({
  apiName: "nodeExecutesGraph",
  one: {
    object: objMurakumoNode,
    metadata: {
      apiName: "executedGraphs",
      displayName: "executedGraphs",
      pluralDisplayName: "executedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPregelGraph,
    metadata: {
      apiName: "executingNode",
      displayName: "executingNode",
      pluralDisplayName: "executingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkPublicationBacksProjection = defineLink({
  apiName: "publicationBacksProjection",
  one: {
    object: objWasmPublication,
    metadata: {
      apiName: "backsProjections",
      displayName: "backsProjections",
      pluralDisplayName: "backsProjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphProjection,
    metadata: {
      apiName: "supportingPublication",
      displayName: "supportingPublication",
      pluralDisplayName: "supportingPublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "publicationId",
});

export const actionActivatePregelGraph = defineCreateObjectAction({
  objectType: objPregelGraph,
  apiName: "activate-pregel-graph",
  displayName: "Activate Pregel Graph",
  description: "Activates a Pregel graph for distributed computation across the Murakumo network.",
  status: "active",
  parameterConfiguration: {
    graphId: reqStr(),
    graphName: reqStr(),
    vertexCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProjectorLifecycle = defineCreateObjectAction({
  objectType: objProjectorLifecycle,
  apiName: "advance-projector-lifecycle",
  displayName: "Advance Projector Lifecycle",
  description: "Transitions the projector lifecycle to the next state (e.g., from initialized to running).",
  status: "active",
  parameterConfiguration: {
    lifecycleId: reqStr(),
    projectorName: reqStr(),
    lifecycleState: reqStr(),
    checkpointInterval: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenTriageSession = defineCreateObjectAction({
  objectType: objTriageSession,
  apiName: "open-triage-session",
  displayName: "Open Triage Session",
  description: "Creates a new human-in-the-loop triage session for reviewing graph computation results.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    operatorId: reqStr(),
    sessionStatus: reqStr(),
    itemsReviewed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMurakumoNode = defineCreateObjectAction({
  objectType: objMurakumoNode,
  apiName: "register-murakumo-node",
  displayName: "Register Murakumo Node",
  description: "Registers a new compute node into the Murakumo distributed network.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    nodeName: reqStr(),
    cpuCapacity: reqDbl(),
    memoryCapacityMb: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishWasmArtifact = defineCreateObjectAction({
  objectType: objWasmPublication,
  apiName: "publish-wasm-artifact",
  displayName: "Publish WASM Artifact",
  description: "Publishes a compiled WebAssembly module to the artifact registry with provenance tracking.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    artifactName: reqStr(),
    version: reqStr(),
    provenanceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshGraphProjection = defineCreateObjectAction({
  objectType: objGraphProjection,
  apiName: "refresh-graph-projection",
  displayName: "Refresh Graph Projection",
  description: "Triggers a refresh of the graph projection to incorporate the latest Pregel computation state.",
  status: "active",
  parameterConfiguration: {
    projectionId: reqStr(),
    projectionName: reqStr(),
    recordCount: reqInt(),
    stalenessSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
