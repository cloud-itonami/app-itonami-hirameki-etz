export const ONTOLOGY_RID = "ri.ontology.itonami.ontology.app-itonami-hirameki-etz";
export const ONTOLOGY_API_NAME = "app-itonami-hirameki-etz";
export const ONTOLOGY_DISPLAY_NAME = "Itonami Hirameki (etz) Ontology";

export const APP_IDENTIFIER = "network.itonami.hiramekietz";
export const HIRAMEKI_ACTOR_ID = "hirameki";
export const HIRAMEKI_ACTOR_GLYPH = "閃";
export const HIRAMEKI_ACTOR_DOMAIN = "hirameki.itonami.cloud";
export const HIRAMEKI_ACTOR_ADR = "2606212200";
export const HIRAMEKI_RIDER_VERSION = "3.5";
export const HIRAMEKI_KOTOBA_APP_VERSION = "0.2.0";
export const HIRAMEKI_KSE_TOPIC = "itonami/actor/hirameki";
export const HIRAMEKI_DATASET_REPOSITORY =
  "https://github.cloud/itonami/com-itonami-hirameki-patents";
export const HIRAMEKI_DATASET_REVISION = "936d7832ad1fbd1873570a58af14b17acc196a0d";
export const HIRAMEKI_SUBSTRATE_CIDV1 =
  "bafkreieakuefgpxli7n4einc5zdnd5yxnrptwxlmazrpa7tplotufcjk7u";

export const GREEN_CROSS_ADR = "ADR-2608130100";
export const CREDENTIAL_CARDS_ADR = "ADR-0093";
export const RESERVED_YATAVERSE_PORT = 8788;

export const DEFAULT_REF_YEAR = 2026;
export const WORLD_PATENTS_EST = 200_000_000;

export const CPC_SECTIONS = ["A", "B", "C", "D", "E", "F", "G", "H", "Y"] as const;
export type CpcSection = (typeof CPC_SECTIONS)[number];

export const CPC_SECTION_NAMES: Record<CpcSection, string> = {
  A: "Human necessities",
  B: "Performing operations; transporting",
  C: "Chemistry; metallurgy",
  D: "Textiles; paper",
  E: "Fixed constructions",
  F: "Mechanical engineering; lighting; heating; weapons; blasting",
  G: "Physics",
  H: "Electricity",
  Y: "Emerging cross-sectional (climate-mitigation Y02 etc.)",
};

export const ROUTE_KINDS = [
  "release",
  "open-license",
  "de-monopolization",
  "monitor",
] as const;
export type RouteKind = (typeof ROUTE_KINDS)[number];

export const CHOKEPOINT_RISKS = ["low", "moderate", "high", "critical"] as const;
export type ChokepointRisk = (typeof CHOKEPOINT_RISKS)[number];

export const PATENT_STATUSES = [
  "granted",
  "expired",
  "pending",
  "lapsed",
  "withdrawn",
  "public-domain",
] as const;
export type PatentStatus = (typeof PATENT_STATUSES)[number];

export const OPEN_LICENSE_KINDS = [
  "none",
  "pledge",
  "pool",
  "royalty-free-standard",
  "mpp",
  "public-domain",
] as const;
export type OpenLicenseKind = (typeof OPEN_LICENSE_KINDS)[number];

export const RELEASE_STATUSES = [
  "public-domain",
  "expiring-soon",
  "in-force",
  "pending",
  "lapsed-released",
] as const;
export type ReleaseStatus = (typeof RELEASE_STATUSES)[number];

export const PATENT_JURISDICTIONS = ["us", "ep", "wo", "jp"] as const;
export type PatentJurisdiction = (typeof PATENT_JURISDICTIONS)[number];

export const SOURCING_MODES = ["representative", "authoritative"] as const;
export type SourcingMode = (typeof SOURCING_MODES)[number];

export const UNREPRESENTABLE_PREDICATES = [
  ":hirameki/infringement-verdict",
  ":hirameki/fto-opinion",
  ":hirameki/equity-signal",
  ":hirameki.patent/imposes-on",
  ":hirameki.patent/design-around",
  ":hirameki.inventor/person",
] as const;
export type UnrepresentablePredicate = (typeof UNREPRESENTABLE_PREDICATES)[number];

export const HIRAMEKI_CHARTER_GATES = [
  "G1",
  "G2",
  "G3",
  "G4",
  "G5",
  "G6",
  "G7",
  "G8",
  "G9",
] as const;
export type HiramekiCharterGateCode = (typeof HIRAMEKI_CHARTER_GATES)[number];

export const HIRAMEKI_GATE_NAMES: Record<HiramekiCharterGateCode, string> = {
  G1: "release-map-not-verdict",
  G2: "patent-is-object-never-holder",
  G3: "non-adjudicating-no-forecast",
  G4: "lawful-release-only",
  G5: "kotoba-eavt-native",
  G6: "aggregate-no-person-inventor",
  G7: "murakumo-only",
  G8: "no-server-key",
  G9: "dataset-repository-contract",
};

export const HIRAMEKI_GATE_RULES: Record<HiramekiCharterGateCode, string> = {
  G1: "A RELEASE map (exclusivity->commons), NEVER a patent-busting / FTO-opinion / infringement-determination / per-company-verdict / patent-equity signal; :hirameki/infringement-verdict, :hirameki/fto-opinion, :hirameki/equity-signal unrepresentable.",
  G2: "A patent is the GATED OBJECT, never a holder source -- only an assignee/holder imposes exclusivity; :hirameki.patent/imposes-on unrepresentable.",
  G3: "Patent status (granted/expired) + assignee share are DISCLOSED facts from the issuing office, never re-judged (no validity/novelty verdict) and never a forecast.",
  G4: "Release via statutory expiry / public-domain / voluntary open licensing (pledge / pool / FRAND-zero / MPP) only; circumvention / infringement / design-around-to-evade unrepresentable (:hirameki.patent/design-around).",
  G5: "State is kotoba EAVT Datoms (no SQL/RisingWave/Cypher -- supersedes ADR-2604251024); derived datoms flagged :hirameki/derived + :hirameki/sourcing.",
  G6: "Aggregate-first; assignee = org; NO person-level inventor targeting (:hirameki.inventor/person unrepresentable); no-doxxing.",
  G7: "Any narration via Murakumo no-VKE mesh only (DEFAULT-PREFERRED per Rider v3.3 s2(i) / ADR-2606172359).",
  G8: "Platform holds no key; live primary-source ingest + IPFS pin/IPNS publish are operator steps (R0 seed = :representative).",
  G9: "Corpus comes from the pinned com-itonami-hirameki-patents repository; canonical metadata and artifacts are EDN and each artifact has a CIDv1 raw/sha2-256 contract.",
};

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const OPERATION_STATUSES = [
  "verified",
  "observed",
  "evaluated",
  "recorded",
  "blocked",
] as const;
export type OperationStatus = (typeof OPERATION_STATUSES)[number];

export const EXECUTION_PLANES = ["local-node24", "awai-vm-linux", "github-ci"] as const;
export type ExecutionPlane = (typeof EXECUTION_PLANES)[number];

export const GREEN_CROSS_POLICY = {
  adr: GREEN_CROSS_ADR,
  credentialCardsAdr: CREDENTIAL_CARDS_ADR,
  failClosed: true,
  defaultEgressPermitted: false,
  reviewedProvidersOnly: true,
  zeroUnreviewedFallback: true,
  reservedPort: RESERVED_YATAVERSE_PORT,
} as const;
