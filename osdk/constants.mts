export const REPO_FULL_NAME = "network-awai/app-pregel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-pregel-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.pregelawaiontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppPregel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pregel AWAI Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Pregel HITL graph-compute pipeline with Murakumo node registration, projector lifecycle management, WASM artifact publication, and triage session governance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "pregelAwaiOntologyToRepositoryAnchor",
    "fromObject": "PregelGraph",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "pregelAwaiOntologyToCanonicalParent",
    "fromObject": "PregelGraph",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/pregel-awai-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PregelGraph": "graphId",
  "MurakumoNode": "nodeId",
  "ProjectorLifecycle": "lifecycleId",
  "TriageSession": "sessionId",
  "WasmPublication": "publicationId",
  "GraphProjection": "projectionId"
} as const;
export const ACTION_BINDINGS = {
  "activate-pregel-graph": {
    "objectType": "PregelGraph",
    "primaryKey": "graphId"
  },
  "advance-projector-lifecycle": {
    "objectType": "ProjectorLifecycle",
    "primaryKey": "lifecycleId"
  },
  "open-triage-session": {
    "objectType": "TriageSession",
    "primaryKey": "sessionId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmPublication",
    "primaryKey": "publicationId"
  },
  "refresh-graph-projection": {
    "objectType": "GraphProjection",
    "primaryKey": "projectionId"
  },
  "register-murakumo-node": {
    "objectType": "MurakumoNode",
    "primaryKey": "nodeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
