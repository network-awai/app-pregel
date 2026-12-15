export const REPO_FULL_NAME = "network-awai/app-pregel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-pregel-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.pregeltriagenetwork" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppPregel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pregel Triage Network" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Pregel graph computation pipelines, projector lifecycles, and HITL triage workflows within the Murakumo distributed processing network." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pregel-triage-network-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PregelGraph": "graphId",
  "ProjectorLifecycle": "lifecycleId",
  "TriageSession": "sessionId",
  "MurakumoNode": "nodeId",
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
  "register-murakumo-node": {
    "objectType": "MurakumoNode",
    "primaryKey": "nodeId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmPublication",
    "primaryKey": "publicationId"
  },
  "refresh-graph-projection": {
    "objectType": "GraphProjection",
    "primaryKey": "projectionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
