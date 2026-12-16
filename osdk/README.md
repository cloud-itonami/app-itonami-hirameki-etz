<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hirameki-etz — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hirameki-etz-v1`
- **Display Name**: Hirameki 閃 ETZ Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hiramekiEtzGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hiramekiEtzGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HiramekiCharterGate` (PK: `entityId`) — A governance checkpoint that validates whether a technology field may proceed from VALIDATE_ONLY to VALIDATE_AND_EXECUTE under ADR-2606212200.
- `PublicPatentRecord` (PK: `entityId`) — A patent filing or grant record tracked through the Hirameki release pipeline, with jurisdiction and status metadata.
- `TechnologyField` (PK: `entityId`) — A domain-specific technology area that maps to CPC sections and governs which patent records and dataset artifacts are associated.
- `DatasetArtifactContract` (PK: `entityId`) — A contract governing the lifecycle of a dataset artifact, including its sourcing, licensing, and governance status.
- `ReleaseMapSnapshot` (PK: `entityId`) — An immutable point-in-time snapshot of the release map, capturing which artifacts and patent records are included in a release.
- `HiramekiGateReceipt` (PK: `entityId`) — An immutable receipt recording the outcome of a charter gate evaluation, including chokepoint risk assessment.
