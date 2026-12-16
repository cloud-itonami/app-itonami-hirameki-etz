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

export const objHiramekiCharterGate = defineObject({
  apiName: "HiramekiCharterGate",
  displayName: "Hirameki Charter Gate",
  pluralDisplayName: "Hirameki Charter Gates",
  description: "A governance checkpoint that validates whether a technology field may proceed from VALIDATE_ONLY to VALIDATE_AND_EXECUTE under ADR-2606212200.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    gateStatus: str(),
    executionPlane: str(),
    admittedAt: ts(),
    isBlocking: bool(),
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

export const objPublicPatentRecord = defineObject({
  apiName: "PublicPatentRecord",
  displayName: "Public Patent Record",
  pluralDisplayName: "Public Patent Records",
  description: "A patent filing or grant record tracked through the Hirameki release pipeline, with jurisdiction and status metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patentNumber: str(),
    jurisdiction: str(),
    patentStatus: str(),
    releaseClockStart: ts(),
    releaseClockExpiry: ts(),
    openLicenseKind: str(),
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

export const objTechnologyField = defineObject({
  apiName: "TechnologyField",
  displayName: "Technology Field",
  pluralDisplayName: "Technology Fields",
  description: "A domain-specific technology area that maps to CPC sections and governs which patent records and dataset artifacts are associated.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldName: str(),
    cpcSectionCode: str(),
    routeKind: str(),
    observationCount: int(),
    lastObservedAt: ts(),
    isActive: bool(),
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

export const objDatasetArtifactContract = defineObject({
  apiName: "DatasetArtifactContract",
  displayName: "Dataset Artifact Contract",
  pluralDisplayName: "Dataset Artifact Contracts",
  description: "A contract governing the lifecycle of a dataset artifact, including its sourcing, licensing, and governance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    operationStatus: str(),
    releaseStatus: str(),
    contractDigest: str(),
    signedAt: ts(),
    isEnforceable: bool(),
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

export const objReleaseMapSnapshot = defineObject({
  apiName: "ReleaseMapSnapshot",
  displayName: "Release Map Snapshot",
  pluralDisplayName: "Release Map Snapshots",
  description: "An immutable point-in-time snapshot of the release map, capturing which artifacts and patent records are included in a release.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotVersion: str(),
    artifactCount: int(),
    patentRecordCount: int(),
    capturedAt: ts(),
    isFrozen: bool(),
    coverageRatio: dbl(),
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

export const objHiramekiGateReceipt = defineObject({
  apiName: "HiramekiGateReceipt",
  displayName: "Hirameki Gate Receipt",
  pluralDisplayName: "Hirameki Gate Receipts",
  description: "An immutable receipt recording the outcome of a charter gate evaluation, including chokepoint risk assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptDigest: str(),
    chokepointRiskLevel: str(),
    decisionRationale: str(),
    issuedAt: ts(),
    isFinal: bool(),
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

export const linkTechnologyFieldHasPatentRecord = defineLink({
  apiName: "technologyFieldHasPatentRecord",
  one: {
    object: objTechnologyField,
    metadata: {
      apiName: "patentRecords",
      displayName: "patentRecords",
      pluralDisplayName: "patentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicPatentRecord,
    metadata: {
      apiName: "technologyFields",
      displayName: "technologyFields",
      pluralDisplayName: "technologyFields",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTechnologyFieldHasDatasetContract = defineLink({
  apiName: "technologyFieldHasDatasetContract",
  one: {
    object: objTechnologyField,
    metadata: {
      apiName: "datasetContracts",
      displayName: "datasetContracts",
      pluralDisplayName: "datasetContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatasetArtifactContract,
    metadata: {
      apiName: "technologyFields",
      displayName: "technologyFields",
      pluralDisplayName: "technologyFields",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHiramekiCharterGateProducedReceipt = defineLink({
  apiName: "hiramekiCharterGateProducedReceipt",
  one: {
    object: objHiramekiCharterGate,
    metadata: {
      apiName: "gateReceipts",
      displayName: "gateReceipts",
      pluralDisplayName: "gateReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHiramekiGateReceipt,
    metadata: {
      apiName: "charterGate",
      displayName: "charterGate",
      pluralDisplayName: "charterGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDatasetContractIncludedInSnapshot = defineLink({
  apiName: "datasetContractIncludedInSnapshot",
  one: {
    object: objDatasetArtifactContract,
    metadata: {
      apiName: "snapshots",
      displayName: "snapshots",
      pluralDisplayName: "snapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseMapSnapshot,
    metadata: {
      apiName: "datasetContracts",
      displayName: "datasetContracts",
      pluralDisplayName: "datasetContracts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHiramekiCharterGateGovernsField = defineLink({
  apiName: "hiramekiCharterGateGovernsField",
  one: {
    object: objHiramekiCharterGate,
    metadata: {
      apiName: "governedFields",
      displayName: "governedFields",
      pluralDisplayName: "governedFields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnologyField,
    metadata: {
      apiName: "charterGates",
      displayName: "charterGates",
      pluralDisplayName: "charterGates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hiramekiEtzGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hiramekiEtzGovernanceGovernedRecords",
      displayName: "hiramekiEtzGovernanceGovernedRecords",
      pluralDisplayName: "hiramekiEtzGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHiramekiCharterGate,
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
  apiName: "hiramekiEtzGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hiramekiEtzGovernanceDomainItems",
      displayName: "hiramekiEtzGovernanceDomainItems",
      pluralDisplayName: "hiramekiEtzGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHiramekiCharterGate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEvaluateHiramekiCharterGate = defineCreateObjectAction({
  objectType: objHiramekiCharterGate,
  apiName: "evaluate-hirameki-charter-gate",
  displayName: "Evaluate Hirameki Charter Gate",
  description: "Evaluates whether a charter gate should transition from PENDING to APPROVED or REJECTED based on chokepoint risk and validation digest consistency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    gateStatus: reqStr(),
    executionPlane: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFieldObservation = defineCreateObjectAction({
  objectType: objTechnologyField,
  apiName: "record-field-observation",
  displayName: "Record Field Observation",
  description: "Records a new observation against a technology field, updating the observation count and last observed timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fieldName: reqStr(),
    cpcSectionCode: reqStr(),
    routeKind: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHiramekiGateReceipt = defineCreateObjectAction({
  objectType: objHiramekiGateReceipt,
  apiName: "record-hirameki-gate-receipt",
  displayName: "Record Hirameki Gate Receipt",
  description: "Creates an immutable gate receipt capturing the outcome of a charter gate evaluation, including chokepoint risk level and decision rationale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptDigest: reqStr(),
    chokepointRiskLevel: reqStr(),
    decisionRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPatentReleaseClock = defineCreateObjectAction({
  objectType: objPublicPatentRecord,
  apiName: "record-patent-release-clock",
  displayName: "Record Patent Release Clock",
  description: "Updates the release clock start and expiry timestamps on a patent record, triggering downstream release map recalculation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patentNumber: reqStr(),
    jurisdiction: reqStr(),
    patentStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFreezeReleaseMapSnapshot = defineCreateObjectAction({
  objectType: objReleaseMapSnapshot,
  apiName: "freeze-release-map-snapshot",
  displayName: "Freeze Release Map Snapshot",
  description: "Marks a release map snapshot as frozen and immutable, preventing further artifact or patent record additions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotVersion: reqStr(),
    artifactCount: reqInt(),
    patentRecordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
