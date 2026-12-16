import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPregelGraph = defineObject({
  apiName: "PregelGraph",
  displayName: "Pregel Graph",
  pluralDisplayName: "Pregel Graphs",
  description: "A directed acyclic graph of computation stages orchestrated via the Pregel model, backed by lg_pregel graph definitions.",
  primaryKeyPropertyApiName: "graphId",
  titlePropertyApiName: "graphId",
  implementsInterfaces: interfaceMapping,
  properties: {
    graphId: str(),
    graphName: str(),
    stageCount: int(),
    isActive: bool(),
    lastActivatedAt: ts(),
    sessionId: str(),
    publicationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoNode = defineObject({
  apiName: "MurakumoNode",
  displayName: "Murakumo Node",
  pluralDisplayName: "Murakumo Nodes",
  description: "A compute node registered in the Murakumo cluster that executes Pregel supersteps and projector operations.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeName: str(),
    capacityScore: dbl(),
    isOnline: bool(),
    registeredAt: ts(),
    graphId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProjectorLifecycle = defineObject({
  apiName: "ProjectorLifecycle",
  displayName: "Projector Lifecycle",
  pluralDisplayName: "Projector Lifecycles",
  description: "Tracks the lifecycle state of a projector that materializes graph state into queryable projections.",
  primaryKeyPropertyApiName: "lifecycleId",
  titlePropertyApiName: "lifecycleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lifecycleId: str(),
    projectorName: str(),
    currentPhase: str(),
    checkpointInterval: int(),
    lastPhaseChangeAt: ts(),
    nodeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageSession = defineObject({
  apiName: "TriageSession",
  displayName: "Triage Session",
  pluralDisplayName: "Triage Sessions",
  description: "A human-in-the-loop triage session where an operator reviews and adjudicates graph computation results.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    operatorId: str(),
    sessionStatus: str(),
    itemsReviewed: int(),
    openedAt: ts(),
    resolutionDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmPublication = defineObject({
  apiName: "WasmPublication",
  displayName: "WASM Publication",
  pluralDisplayName: "WASM Publications",
  description: "A published WebAssembly artifact derived from Clojure source, with provenance and publication metadata.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    artifactDigest: str(),
    sourceCommit: str(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphProjection = defineObject({
  apiName: "GraphProjection",
  displayName: "Graph Projection",
  pluralDisplayName: "Graph Projections",
  description: "A materialized projection of Pregel graph state, refreshed periodically from projector lifecycle output.",
  primaryKeyPropertyApiName: "projectionId",
  titlePropertyApiName: "projectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    projectionId: str(),
    projectionName: str(),
    recordCount: int(),
    stalenessScore: dbl(),
    lastRefreshedAt: ts(),
    isActive: bool(),
    lifecycleId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGraphHasMurakumoNode = defineLink({
  apiName: "graphHasMurakumoNode",
  one: {
    object: objPregelGraph,
    metadata: {
      apiName: "assignedNodes",
      displayName: "assignedNodes",
      pluralDisplayName: "assignedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoNode,
    metadata: {
      apiName: "hostingGraphs",
      displayName: "hostingGraphs",
      pluralDisplayName: "hostingGraphs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkProjectorDrivesProjection = defineLink({
  apiName: "projectorDrivesProjection",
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
      apiName: "drivingProjector",
      displayName: "drivingProjector",
      pluralDisplayName: "drivingProjector",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lifecycleId",
});

export const linkTriageReviewsGraph = defineLink({
  apiName: "triageReviewsGraph",
  one: {
    object: objTriageSession,
    metadata: {
      apiName: "reviewedGraphs",
      displayName: "reviewedGraphs",
      pluralDisplayName: "reviewedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPregelGraph,
    metadata: {
      apiName: "triageSessions",
      displayName: "triageSessions",
      pluralDisplayName: "triageSessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkPublicationBindsArtifact = defineLink({
  apiName: "publicationBindsArtifact",
  one: {
    object: objWasmPublication,
    metadata: {
      apiName: "compiledGraphs",
      displayName: "compiledGraphs",
      pluralDisplayName: "compiledGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPregelGraph,
    metadata: {
      apiName: "sourcePublication",
      displayName: "sourcePublication",
      pluralDisplayName: "sourcePublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "publicationId",
});

export const linkMurakumoExecutesProjector = defineLink({
  apiName: "murakumoExecutesProjector",
  one: {
    object: objMurakumoNode,
    metadata: {
      apiName: "runningProjectors",
      displayName: "runningProjectors",
      pluralDisplayName: "runningProjectors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectorLifecycle,
    metadata: {
      apiName: "executingNode",
      displayName: "executingNode",
      pluralDisplayName: "executingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "pregelAwaiOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "pregelAwaiOntologyGovernedRecords",
      displayName: "pregelAwaiOntologyGovernedRecords",
      pluralDisplayName: "pregelAwaiOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPregelGraph,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "pregelAwaiOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "pregelAwaiOntologyDomainItems",
      displayName: "pregelAwaiOntologyDomainItems",
      pluralDisplayName: "pregelAwaiOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPregelGraph,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivatePregelGraph = defineCreateObjectAction({
  objectType: objPregelGraph,
  apiName: "activate-pregel-graph",
  displayName: "Activate Pregel Graph",
  description: "Activates a Pregel graph, transitioning it to an active state and scheduling superstep execution across assigned Murakumo nodes.",
  status: "active",
  parameterConfiguration: {
    graphId: reqStr(),
    graphName: reqStr(),
    stageCount: reqInt(),
    isActive: reqBool(),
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
  description: "Transitions the projector lifecycle to the next phase (INITIALIZING → RUNNING → PAUSED → DRAINING → TERMINATED).",
  status: "active",
  parameterConfiguration: {
    lifecycleId: reqStr(),
    projectorName: reqStr(),
    currentPhase: reqStr(),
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
  description: "Opens a new human-in-the-loop triage session for reviewing graph computation results.",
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

export const actionPublishWasmArtifact = defineCreateObjectAction({
  objectType: objWasmPublication,
  apiName: "publish-wasm-artifact",
  displayName: "Publish WASM Artifact",
  description: "Publishes a compiled WebAssembly artifact to the registry with provenance and validation digest binding.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    artifactDigest: reqStr(),
    sourceCommit: reqStr(),
    isPublished: reqBool(),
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
  description: "Triggers a refresh of the graph projection from the latest projector lifecycle output, updating record counts and staleness scores.",
  status: "active",
  parameterConfiguration: {
    projectionId: reqStr(),
    projectionName: reqStr(),
    recordCount: reqInt(),
    stalenessScore: reqDbl(),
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
  description: "Registers a new compute node in the Murakumo cluster with capacity scoring and egress posture configuration.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    nodeName: reqStr(),
    capacityScore: reqDbl(),
    isOnline: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
