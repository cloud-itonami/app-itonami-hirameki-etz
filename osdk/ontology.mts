import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";
import {
  CHOKEPOINT_RISKS,
  CPC_SECTIONS,
  EXECUTION_MODES,
  EXECUTION_PLANES,
  HIRAMEKI_CHARTER_GATES,
  OPEN_LICENSE_KINDS,
  OPERATION_STATUSES,
  PATENT_JURISDICTIONS,
  PATENT_STATUSES,
  RELEASE_STATUSES,
  ROUTE_KINDS,
  SOURCING_MODES,
} from "./constants.mts";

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

const requiredStr = () => ({ customParameterType: "string" as const, required: true });
const requiredInt = () => ({ customParameterType: "integer" as const, required: true });
const requiredDbl = () => ({ customParameterType: "double" as const, required: true });
const requiredBool = () => ({ customParameterType: "boolean" as const, required: true });
const requiredTs = () => ({ customParameterType: "timestamp" as const, required: true });
const requiredChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description:
    "Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});

export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description:
    "Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).",
});

export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description:
    "Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).",
});

export const sptStatus = defineSharedPropertyType({
  apiName: "status",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance status.",
});

export const hiramekiGovernedArtifact = defineInterface({
  apiName: "HiramekiGovernedArtifact",
  displayName: "Hirameki Governed Artifact",
  description:
    "Common interface for cloud-itonami/app-itonami-hirameki-etz (Hirameki 閃) objects governed under charter gates G1-G9 (ADR-2606212200), Green-Cross (ADR-2608130100), and Credential Cards (ADR-0093).",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    status: sptStatus,
  },
});

const interfaceMapping = [
  {
    implements: hiramekiGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "status", mapsTo: "status" },
    ],
  },
];

// 1/7: ReleaseMapSnapshot
export const releaseMapSnapshot = defineObject({
  apiName: "ReleaseMapSnapshot",
  displayName: "Release Map Snapshot",
  pluralDisplayName: "Release Map Snapshots",
  description:
    "Observation snapshot of the Hirameki 閃 public-patent release map (exclusivity->commons) over Kotoba EAVT seed, ontology, schema, and manifest artifacts.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "actorDomain",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    actorId: str(),
    actorGlyph: str(),
    actorDomain: str(),
    refYear: int(),
    fieldCount: int(),
    patentCount: int(),
    sectionsCovered: int(),
    sectionsTarget: int(),
    sectionsGap: int(),
    corpusWorldEst: int(),
    datasetRevision: str(),
    datasetCidv1: str(),
    datomCount: int(),
    datomsSha256: str(),
    seedSha256: str(),
    ontologyEdnSha256: str(),
    schemaEdnSha256: str(),
    manifestSha256: str(),
    infringementVerdict: bool(),
    ftoOpinion: bool(),
    equitySignal: bool(),
    patentImposesOn: bool(),
    designAround: bool(),
    personInventorData: bool(),
    serverHeldKey: bool(),
    nonMurakumoNarration: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 2/7: CpcSectionAggregate
export const cpcSectionAggregate = defineObject({
  apiName: "CpcSectionAggregate",
  displayName: "CPC Section Aggregate",
  pluralDisplayName: "CPC Section Aggregates",
  description:
    "Derived aggregate over a CPC section (A..H, Y) recording field count, mean exclusivity load, and release-routed field count.",
  primaryKeyPropertyApiName: "sectionId",
  titlePropertyApiName: "sectionName",
  implementsInterfaces: interfaceMapping,
  properties: {
    sectionId: str(),
    snapshotId: str(),
    sectionName: str(),
    fieldCount: int(),
    meanExclusivityLoad: dbl(),
    releaseRoutedCount: int(),
    isCovered: bool(),
    refYear: int(),
    sourcing: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 3/7: TechnologyField
export const technologyField = defineObject({
  apiName: "TechnologyField",
  displayName: "Technology Field",
  pluralDisplayName: "Technology Fields",
  description:
    "CPC/IPC technology subclass concentration unit carrying org-level assignee exclusivity shares, named-HHI lower bound, release-readiness buffer, and release route (G1-G6).",
  primaryKeyPropertyApiName: "fieldId",
  titlePropertyApiName: "name",
  implementsInterfaces: interfaceMapping,
  properties: {
    fieldId: str(),
    snapshotId: str(),
    name: str(),
    cpcSection: str(),
    cpcSubclass: str(),
    patentsEst: int(),
    topAssignee: str(),
    topAssigneeShare: int(),
    namedHhi: dbl(),
    chokepointRisk: str(),
    essentiality: dbl(),
    expiredShare: dbl(),
    expiringSoonShare: dbl(),
    openLicenseShare: dbl(),
    exclusivityLoad: dbl(),
    releaseReadiness: dbl(),
    route: str(),
    refYear: int(),
    sourcing: str(),
    note: str(),
    infringementVerdict: bool(),
    ftoOpinion: bool(),
    equitySignal: bool(),
    designAround: bool(),
    personInventorTargeted: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 4/7: PublicPatentRecord
export const publicPatentRecord = defineObject({
  apiName: "PublicPatentRecord",
  displayName: "Public Patent Record",
  pluralDisplayName: "Public Patent Records",
  description:
    "Exemplar public patent record (the gated OBJECT, never an imposing holder per G2) carrying disclosed office status and statutory release-clock readout (G3/G4/G6).",
  primaryKeyPropertyApiName: "patentId",
  titlePropertyApiName: "title",
  implementsInterfaces: interfaceMapping,
  properties: {
    patentId: str(),
    title: str(),
    jurisdiction: str(),
    fieldId: str(),
    assignee: str(),
    filingYear: int(),
    grantYear: int(),
    termYears: int(),
    patentStatus: str(),
    openLicense: str(),
    essentiality: dbl(),
    yearsToExpiry: int(),
    releaseStatus: str(),
    sourcing: str(),
    note: str(),
    patentImposesOn: bool(),
    designAround: bool(),
    personInventorData: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 5/7: DatasetArtifactContract
export const datasetArtifactContract = defineObject({
  apiName: "DatasetArtifactContract",
  displayName: "Dataset Artifact Contract",
  pluralDisplayName: "Dataset Artifact Contracts",
  description:
    "Pinned com-itonami-hirameki-patents repository artifact contract carrying revision and CIDv1 raw/sha2-256 content-addressing metadata (G9).",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "fileName",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    snapshotId: str(),
    repository: str(),
    revision: str(),
    substrate: str(),
    fileName: str(),
    bytes: int(),
    cidv1: str(),
    contentAddressed: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 6/7: HiramekiCharterGate
export const hiramekiCharterGate = defineObject({
  apiName: "HiramekiCharterGate",
  displayName: "Hirameki Charter Gate",
  pluralDisplayName: "Hirameki Charter Gates",
  description:
    "Structural charter gate evaluation (G1-G9 from manifest.edn / ADR-2606212200) enforcing unrepresentable predicates, Green-Cross (ADR-2608130100), and Credential Cards (ADR-0093).",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    snapshotId: str(),
    actorId: str(),
    actorGlyph: str(),
    adrId: str(),
    gateCode: str(),
    gateName: str(),
    ruleSummary: str(),
    unrepresentableEnforced: bool(),
    reviewedProvidersOnly: bool(),
    passed: bool(),
    greenCrossAdr: str(),
    credentialCardsAdr: str(),
    appIdentifier: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 7/7: HiramekiGateReceipt
export const hiramekiGateReceipt = defineObject({
  apiName: "HiramekiGateReceipt",
  displayName: "Hirameki Gate Receipt",
  pluralDisplayName: "Hirameki Gate Receipts",
  description:
    "Auditable receipt recording G1-G9 charter compliance, unrepresentable predicate verification, G9 dataset contract checks, Green-Cross posture, and deterministic SHA-256 digests.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    gateId: str(),
    snapshotId: str(),
    executionPlane: str(),
    allNineGatesPassed: bool(),
    unrepresentableVerified: bool(),
    datasetContractVerified: bool(),
    reviewedProvidersOnly: bool(),
    seedSha256: str(),
    ontologyEdnSha256: str(),
    sdkTreeSha256: str(),
    sdkSha256: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 6 LinkTypes across all 7 ObjectTypes
export const snapshotTechnologyFieldsLink = defineLink({
  apiName: "snapshot-technology-fields",
  one: {
    object: releaseMapSnapshot,
    metadata: {
      apiName: "technologyFields",
      displayName: "Technology Field",
      pluralDisplayName: "Technology Fields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: technologyField,
    metadata: {
      apiName: "releaseMapSnapshot",
      displayName: "Release Map Snapshot",
      pluralDisplayName: "Release Map Snapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const sectionTechnologyFieldsLink = defineLink({
  apiName: "section-technology-fields",
  one: {
    object: cpcSectionAggregate,
    metadata: {
      apiName: "technologyFields",
      displayName: "Technology Field",
      pluralDisplayName: "Technology Fields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: technologyField,
    metadata: {
      apiName: "cpcSectionAggregate",
      displayName: "CPC Section Aggregate",
      pluralDisplayName: "CPC Section Aggregates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cpcSection",
});

export const fieldPublicPatentsLink = defineLink({
  apiName: "field-public-patents",
  one: {
    object: technologyField,
    metadata: {
      apiName: "publicPatents",
      displayName: "Public Patent Record",
      pluralDisplayName: "Public Patent Records",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: publicPatentRecord,
    metadata: {
      apiName: "technologyField",
      displayName: "Technology Field",
      pluralDisplayName: "Technology Fields",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "fieldId",
});

export const snapshotDatasetArtifactsLink = defineLink({
  apiName: "snapshot-dataset-artifacts",
  one: {
    object: releaseMapSnapshot,
    metadata: {
      apiName: "datasetArtifacts",
      displayName: "Dataset Artifact Contract",
      pluralDisplayName: "Dataset Artifact Contracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: datasetArtifactContract,
    metadata: {
      apiName: "releaseMapSnapshot",
      displayName: "Release Map Snapshot",
      pluralDisplayName: "Release Map Snapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const snapshotCharterGatesLink = defineLink({
  apiName: "snapshot-charter-gates",
  one: {
    object: releaseMapSnapshot,
    metadata: {
      apiName: "charterGates",
      displayName: "Hirameki Charter Gate",
      pluralDisplayName: "Hirameki Charter Gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: hiramekiCharterGate,
    metadata: {
      apiName: "releaseMapSnapshot",
      displayName: "Release Map Snapshot",
      pluralDisplayName: "Release Map Snapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const gateReceiptsLink = defineLink({
  apiName: "gate-receipts",
  one: {
    object: hiramekiCharterGate,
    metadata: {
      apiName: "gateReceipts",
      displayName: "Hirameki Gate Receipt",
      pluralDisplayName: "Hirameki Gate Receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: hiramekiGateReceipt,
    metadata: {
      apiName: "charterGate",
      displayName: "Hirameki Charter Gate",
      pluralDisplayName: "Hirameki Charter Gates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

// 4 ActionTypes (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE)
export const recordFieldObservation = defineCreateObjectAction({
  objectType: technologyField,
  apiName: "record-field-observation",
  displayName: "RecordFieldObservation",
  description:
    "Record an observed CPC technology field concentration and release-readiness route while enforcing G1/G3/G4/G6 fail-closed charter gates.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    fieldId: requiredStr(),
    snapshotId: requiredStr(),
    name: requiredStr(),
    cpcSection: requiredChoice(CPC_SECTIONS),
    cpcSubclass: requiredStr(),
    patentsEst: requiredInt(),
    topAssignee: requiredStr(),
    topAssigneeShare: requiredInt(),
    namedHhi: requiredDbl(),
    chokepointRisk: requiredChoice(CHOKEPOINT_RISKS),
    essentiality: requiredDbl(),
    expiredShare: requiredDbl(),
    expiringSoonShare: requiredDbl(),
    openLicenseShare: requiredDbl(),
    exclusivityLoad: requiredDbl(),
    releaseReadiness: requiredDbl(),
    route: requiredChoice(ROUTE_KINDS),
    refYear: requiredInt(),
    sourcing: requiredChoice(SOURCING_MODES),
    note: requiredStr(),
    infringementVerdict: requiredBool(),
    ftoOpinion: requiredBool(),
    equitySignal: requiredBool(),
    designAround: requiredBool(),
    personInventorTargeted: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const recordPatentReleaseClock = defineCreateObjectAction({
  objectType: publicPatentRecord,
  apiName: "record-patent-release-clock",
  displayName: "RecordPatentReleaseClock",
  description:
    "Record an exemplar public patent release-clock observation (the gated object, never an imposing holder per G2; no design-around per G4; no person inventor per G6).",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    patentId: requiredStr(),
    title: requiredStr(),
    jurisdiction: requiredChoice(PATENT_JURISDICTIONS),
    fieldId: requiredStr(),
    assignee: requiredStr(),
    filingYear: requiredInt(),
    grantYear: requiredInt(),
    termYears: requiredInt(),
    patentStatus: requiredChoice(PATENT_STATUSES),
    openLicense: requiredChoice(OPEN_LICENSE_KINDS),
    essentiality: requiredDbl(),
    yearsToExpiry: requiredInt(),
    releaseStatus: requiredChoice(RELEASE_STATUSES),
    sourcing: requiredChoice(SOURCING_MODES),
    note: requiredStr(),
    patentImposesOn: requiredBool(),
    designAround: requiredBool(),
    personInventorData: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const evaluateHiramekiCharterGate = defineCreateObjectAction({
  objectType: hiramekiCharterGate,
  apiName: "evaluate-hirameki-charter-gate",
  displayName: "EvaluateHiramekiCharterGate",
  description:
    "Evaluate and record a HiramekiCharterGate enforcing G1-G9 structural gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    gateId: requiredStr(),
    snapshotId: requiredStr(),
    actorId: requiredStr(),
    actorGlyph: requiredStr(),
    adrId: requiredStr(),
    gateCode: requiredChoice(HIRAMEKI_CHARTER_GATES),
    gateName: requiredStr(),
    ruleSummary: requiredStr(),
    unrepresentableEnforced: requiredBool(),
    reviewedProvidersOnly: requiredBool(),
    passed: requiredBool(),
    greenCrossAdr: requiredStr(),
    credentialCardsAdr: requiredStr(),
    appIdentifier: requiredStr(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const recordHiramekiGateReceipt = defineCreateObjectAction({
  objectType: hiramekiGateReceipt,
  apiName: "record-hirameki-gate-receipt",
  displayName: "RecordHiramekiGateReceipt",
  description:
    "Record an auditable HiramekiGateReceipt attesting G1-G9 charter compliance, unrepresentable predicates, G9 dataset contract, and deterministic SHA-256 digests.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    receiptId: requiredStr(),
    gateId: requiredStr(),
    snapshotId: requiredStr(),
    executionPlane: requiredChoice(EXECUTION_PLANES),
    allNineGatesPassed: requiredBool(),
    unrepresentableVerified: requiredBool(),
    datasetContractVerified: requiredBool(),
    reviewedProvidersOnly: requiredBool(),
    seedSha256: requiredStr(),
    ontologyEdnSha256: requiredStr(),
    sdkTreeSha256: requiredStr(),
    sdkSha256: requiredStr(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});
