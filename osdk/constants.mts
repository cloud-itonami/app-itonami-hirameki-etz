export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hirameki-etz" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hirameki-etz-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hiramekietzgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHiramekiEtz" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hirameki 閃 ETZ Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governance ontology for the Hirameki 閃 (flash) technology-transfer pipeline, tracking charter gates, patent records, field observations, and release maps across edge-tier execution planes." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hiramekiEtzGovernanceToRepositoryAnchor",
    "fromObject": "HiramekiCharterGate",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hiramekiEtzGovernanceToCanonicalParent",
    "fromObject": "HiramekiCharterGate",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/hirameki-etz-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HiramekiCharterGate": "entityId",
  "PublicPatentRecord": "entityId",
  "TechnologyField": "entityId",
  "DatasetArtifactContract": "entityId",
  "ReleaseMapSnapshot": "entityId",
  "HiramekiGateReceipt": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-hirameki-charter-gate": {
    "objectType": "HiramekiCharterGate",
    "primaryKey": "entityId"
  },
  "record-field-observation": {
    "objectType": "TechnologyField",
    "primaryKey": "entityId"
  },
  "record-hirameki-gate-receipt": {
    "objectType": "HiramekiGateReceipt",
    "primaryKey": "entityId"
  },
  "record-patent-release-clock": {
    "objectType": "PublicPatentRecord",
    "primaryKey": "entityId"
  },
  "freeze-release-map-snapshot": {
    "objectType": "ReleaseMapSnapshot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
