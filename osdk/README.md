<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-pregel — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-pregel-v1`
- **Display Name**: Pregel AWAI Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `pregelAwaiOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `pregelAwaiOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PregelGraph` (PK: `graphId`) — A directed acyclic graph of computation stages orchestrated via the Pregel model, backed by lg_pregel graph definitions.
- `MurakumoNode` (PK: `nodeId`) — A compute node registered in the Murakumo cluster that executes Pregel supersteps and projector operations.
- `ProjectorLifecycle` (PK: `lifecycleId`) — Tracks the lifecycle state of a projector that materializes graph state into queryable projections.
- `TriageSession` (PK: `sessionId`) — A human-in-the-loop triage session where an operator reviews and adjudicates graph computation results.
- `WasmPublication` (PK: `publicationId`) — A published WebAssembly artifact derived from Clojure source, with provenance and publication metadata.
- `GraphProjection` (PK: `projectionId`) — A materialized projection of Pregel graph state, refreshed periodically from projector lifecycle output.
