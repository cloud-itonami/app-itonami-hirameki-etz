import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createClient, type Client } from "@osdk/client";
import {
  APP_IDENTIFIER,
  CHOKEPOINT_RISKS,
  CPC_SECTIONS,
  CPC_SECTION_NAMES,
  CREDENTIAL_CARDS_ADR,
  DEFAULT_REF_YEAR,
  EXECUTION_PLANES,
  GREEN_CROSS_ADR,
  GREEN_CROSS_POLICY,
  HIRAMEKI_ACTOR_ADR,
  HIRAMEKI_ACTOR_DOMAIN,
  HIRAMEKI_ACTOR_GLYPH,
  HIRAMEKI_ACTOR_ID,
  HIRAMEKI_CHARTER_GATES,
  HIRAMEKI_DATASET_REPOSITORY,
  HIRAMEKI_DATASET_REVISION,
  HIRAMEKI_GATE_NAMES,
  HIRAMEKI_GATE_RULES,
  HIRAMEKI_KOTOBA_APP_VERSION,
  HIRAMEKI_KSE_TOPIC,
  HIRAMEKI_SUBSTRATE_CIDV1,
  OPEN_LICENSE_KINDS,
  OPERATION_STATUSES,
  PATENT_JURISDICTIONS,
  PATENT_STATUSES,
  RELEASE_STATUSES,
  RESERVED_YATAVERSE_PORT,
  ROUTE_KINDS,
  SOURCING_MODES,
  UNREPRESENTABLE_PREDICATES,
  WORLD_PATENTS_EST,
  type ChokepointRisk,
  type CpcSection,
  type ExecutionMode,
  type HiramekiCharterGateCode,
  type OpenLicenseKind,
  type PatentJurisdiction,
  type PatentStatus,
  type ReleaseStatus,
  type RouteKind,
  type SourcingMode,
} from "./constants.mts";
import {
  $Actions,
  $Interfaces,
  $Objects,
  $ontologyRid,
  evaluateHiramekiCharterGate,
  recordFieldObservation,
  recordHiramekiGateReceipt,
  recordPatentReleaseClock,
} from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const defaultRepoRoot = resolve(osdkDir, "..");

export const DEFAULT_METADATA_PATH = join(osdkDir, "ontology-metadata.json");
export const DEFAULT_SDK_MANIFEST_PATH = join(osdkDir, "sdk-manifest.json");
export const ONTOLOGY_RID = $ontologyRid;
export const SEED_SNAPSHOT_ID = `hirameki-release-map-${DEFAULT_REF_YEAR}`;

const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const ISO_TS_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const FORBIDDEN_HOST_RE = /(^|\.)gftd(\.|$)/i;
const RESERVED_PORT_8788_RE = /(?:127\.0\.0\.1|localhost|host\.lima\.internal|\[::1\]):8788\b/i;

const FORBIDDEN_CREDENTIAL_KEYS = new Set([
  "privatekey",
  "private_key",
  "passphrase",
  "rawpassphrase",
  "raw_passphrase",
  "secret",
  "secrettoken",
  "secret_token",
  "apikey",
  "api_key",
  "password",
  "token",
  "accesstoken",
  "access_token",
  "clientsecret",
  "client_secret",
  "authorization",
  "bearer",
  "cookie",
]);

const SECRET_LEAK_PATTERNS: ReadonlyArray<{ name: string; re: RegExp }> = [
  { name: "openai-or-stripe-secret-key", re: /\bsk-[A-Za-z0-9_-]{16,}\b/ },
  { name: "github-pat", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/ },
  { name: "github-fine-grained-pat", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: "linear-api-key", re: /\blin_api_[A-Za-z0-9_]{16,}\b/ },
  { name: "aws-access-key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "postgres-uri", re: /postgres(?:ql)?:\/\/[^/\s]+:[^@\s]+@/i },
  {
    name: "private-key-pem",
    re: new RegExp(`-----${"BEGIN"} (?:RSA |EC |ED25519 |OPENSSH )?PRIVATE KEY-----`),
  },
  {
    name: "credential-assignment-marker",
    re: /\b(?:private[_-]?key|passphrase|secret[_-]?token|api[_-]?key|api[_-]?secret|signing[_-]?key|bearer[_-]?secret|password)\s*[:=]\s*\S+/i,
  },
  { name: "macos-keychain-cli", re: /\bsecurity\s+find-generic-password\b/i },
];

export type ActionApiName =
  | "record-field-observation"
  | "record-patent-release-clock"
  | "evaluate-hirameki-charter-gate"
  | "record-hirameki-gate-receipt";

type ActionBinding = {
  objectType:
    | "TechnologyField"
    | "PublicPatentRecord"
    | "HiramekiCharterGate"
    | "HiramekiGateReceipt";
  primaryKey: string;
};

export const ACTION_BINDINGS: Record<ActionApiName, ActionBinding> = {
  "record-field-observation": {
    objectType: "TechnologyField",
    primaryKey: "fieldId",
  },
  "record-patent-release-clock": {
    objectType: "PublicPatentRecord",
    primaryKey: "patentId",
  },
  "evaluate-hirameki-charter-gate": {
    objectType: "HiramekiCharterGate",
    primaryKey: "gateId",
  },
  "record-hirameki-gate-receipt": {
    objectType: "HiramekiGateReceipt",
    primaryKey: "receiptId",
  },
};

export type StoredObject = Record<string, unknown> & {
  __apiName: string;
  __primaryKey: string;
  __title: string;
};

export interface SeedFieldRow {
  readonly id: string;
  readonly name: string;
  readonly cpcSection: CpcSection;
  readonly cpcSubclass: string;
  readonly patentsEst: number;
  readonly assignees: ReadonlyArray<readonly [string, number]>;
  readonly essentiality: number;
  readonly expiredShare: number;
  readonly expiringSoonShare: number;
  readonly openLicenseShare: number;
  readonly refYear: number;
  readonly sourcing: SourcingMode;
  readonly note: string;
}

export interface SeedPatentRow {
  readonly id: string;
  readonly title: string;
  readonly jurisdiction: PatentJurisdiction;
  readonly field: string;
  readonly assignee: string;
  readonly filingYear: number;
  readonly grantYear: number;
  readonly termYears: number;
  readonly status: PatentStatus;
  readonly openLicense: OpenLicenseKind;
  readonly essentiality: number;
  readonly sourcing: SourcingMode;
  readonly note: string;
}

export interface AnalyzedField extends SeedFieldRow {
  readonly topAssignee: string;
  readonly topAssigneeShare: number;
  readonly namedHhi: number;
  readonly chokepointRisk: ChokepointRisk;
  readonly exclusivityLoad: number;
  readonly releaseReadiness: number;
  readonly route: RouteKind;
}

export interface AnalyzedPatent extends SeedPatentRow {
  readonly yearsToExpiry: number;
  readonly releaseStatus: ReleaseStatus;
}

export interface SectionAggregateResult {
  readonly sectionId: CpcSection;
  readonly sectionName: string;
  readonly fieldCount: number;
  readonly meanExclusivityLoad: number;
  readonly releaseRoutedCount: number;
  readonly isCovered: boolean;
}

export interface ParsedDatasetArtifact {
  readonly fileName: string;
  readonly bytes: number;
  readonly cidv1: string;
}

export interface ParsedHiramekiManifest {
  readonly actorId: string;
  readonly actorGlyph: string;
  readonly actorDomain: string;
  readonly status: string;
  readonly primaryAdr: string;
  readonly riderVersion: string;
  readonly gates: Array<{ id: string; name: string; rule: string }>;
  readonly allNineGatesPresent: boolean;
  readonly nonGoalIds: string[];
  readonly allFiveNonGoalsPresent: boolean;
  readonly datasetRepository: string;
  readonly datasetRevision: string;
  readonly datasetSubstrate: string;
  readonly datasetContentAddressed: string;
  readonly datasetArtifacts: ParsedDatasetArtifact[];
  readonly substrateCidv1: string;
  readonly sha256: string;
}

export interface ParsedHiramekiOntologyEdn {
  readonly ontologyId: string;
  readonly ontologyVersion: string;
  readonly unrepresentable: string[];
  readonly allUnrepresentableDeclared: boolean;
  readonly patentStatuses: string[];
  readonly sha256: string;
}

export interface LoadedHiramekiRepoArtifacts {
  readonly repoRoot: string;
  readonly manifest: ParsedHiramekiManifest;
  readonly ontologyEdn: ParsedHiramekiOntologyEdn;
  readonly seedSha256: string;
  readonly schemaEdnSha256: string;
  readonly schemaAttributeCount: number;
  readonly schemaHasUnrepresentable: boolean;
  readonly kotobaApp: {
    readonly name: string;
    readonly version: string;
    readonly topic: string;
  };
  readonly fields: readonly SeedFieldRow[];
  readonly patents: readonly SeedPatentRow[];
  readonly analyzeChecks: {
    readonly hasTopAssigneeShare: boolean;
    readonly hasNamedHhi: boolean;
    readonly hasChokepointRisk: boolean;
    readonly hasReleaseReadiness: boolean;
    readonly hasExclusivityLoad: boolean;
    readonly hasRoute: boolean;
    readonly hasReleaseStatus: boolean;
    readonly hasDatoms: boolean;
  };
  readonly app: {
    readonly id: string;
    readonly title: string;
    readonly storageKey: string;
    readonly version: string;
  };
  readonly sdkManifest: {
    readonly ontologySha256: string;
    readonly sdkTreeSha256: string;
    readonly sdkSha256: string;
    readonly fileCount: number;
  };
  readonly errors: string[];
}

export class HiramekiCharterRefusalError extends Error {
  readonly gate: HiramekiCharterGateCode;
  readonly charterRefusal = true;

  constructor(gate: HiramekiCharterGateCode, message: string) {
    super(`${gate}: ${message}`);
    this.name = "HiramekiCharterRefusalError";
    this.gate = gate;
  }
}

export interface HiramekiRuntimeOptions {
  readonly repoRoot?: string;
  readonly endpointUrl?: string;
  readonly token?: string;
  readonly metadataPath?: string;
  readonly storePath?: string;
}

export interface HiramekiOsdkRuntime {
  readonly client: Client;
  readonly ontologyRid: string;
  readonly endpointUrl: string;
  readonly repoArtifacts: LoadedHiramekiRepoArtifacts;
  readonly requests: Array<{ method: string; path: string; body?: unknown }>;
  readonly getSnapshot: () => { objects: Record<string, Record<string, StoredObject>> };
  readonly hasValidationTicket: (digest: string) => boolean;
}

interface FoundryValidationResult {
  result: "VALID" | "INVALID";
  submissionCriteria: Array<{ result: "VALID" | "INVALID"; configuredFailureMessage?: string }>;
  parameters: Record<string, unknown>;
}

interface OntologyMetadataFile {
  ontology: Record<string, unknown>;
  objectTypes: Record<
    string,
    {
      objectType: {
        apiName: string;
        primaryKey: string;
        titleProperty?: string;
      };
    }
  >;
  actionTypes: Record<string, { apiName: string }>;
}

export function sha256Hex(input: string | Buffer): string {
  return createHash("sha256").update(input).digest("hex");
}

function round3(x: number): number {
  return Math.round(x * 1000) / 1000;
}

function clamp01(x: number): number {
  return Math.max(0, Math.min(1, x));
}

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => canonicalize(item));
  }
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    const keys = Object.keys(value as Record<string, unknown>).sort((a, b) =>
      a < b ? -1 : a > b ? 1 : 0,
    );
    for (const key of keys) {
      const v = (value as Record<string, unknown>)[key];
      if (v !== undefined) {
        out[key] = canonicalize(v);
      }
    }
    return out;
  }
  return value;
}

export function computeActionDigest(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
): string {
  const normalized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(parameters)) {
    if (key === "validationDigest" || key === "executionMode" || key === "dryRunVerified") {
      continue;
    }
    normalized[key] = value;
  }
  const canonicalPayload = JSON.stringify(
    canonicalize({
      ontologyRid: ONTOLOGY_RID,
      actionApiName,
      parameters: normalized,
    }),
  );
  return sha256Hex(canonicalPayload);
}

export function assertSafeEndpoint(endpointUrl: string): void {
  let parsed: URL;
  try {
    parsed = new URL(endpointUrl);
  } catch {
    throw new Error(`GREEN_CROSS_INVALID_ENDPOINT: cannot parse URL "${endpointUrl}"`);
  }

  const host = parsed.hostname.toLowerCase();
  const effectivePort =
    parsed.port !== ""
      ? Number(parsed.port)
      : parsed.protocol === "https:"
        ? 443
        : 80;

  if (effectivePort === RESERVED_YATAVERSE_PORT) {
    throw new Error(
      `RESERVED_PORT_8788_VIOLATION: endpoint "${endpointUrl}" targets reserved Yataverse OSDK port 8788`,
    );
  }

  if (FORBIDDEN_HOST_RE.test(host)) {
    throw new Error(
      `GREEN_CROSS_FORBIDDEN_HOST (${GREEN_CROSS_ADR}): host "${host}" is excluded by standing policy`,
    );
  }

  const isLoopback =
    host === "127.0.0.1" || host === "localhost" || host === "::1" || host === "[::1]";
  if (!isLoopback) {
    throw new Error(
      `GREEN_CROSS_EGRESS_DENIED (${GREEN_CROSS_ADR}): external endpoint "${endpointUrl}" is blocked (egress off by default)`,
    );
  }
}

export function scanForCredentialLeaks(value: unknown, path = "$"): string[] {
  const violations: string[] = [];

  if (typeof value === "string") {
    for (const pattern of SECRET_LEAK_PATTERNS) {
      if (pattern.re.test(value)) {
        violations.push(
          `CREDENTIAL_CARD_VIOLATION (${CREDENTIAL_CARDS_ADR}): matched ${pattern.name} at ${path}`,
        );
      }
    }
    if (RESERVED_PORT_8788_RE.test(value)) {
      violations.push(
        `RESERVED_PORT_8788_VIOLATION: payload references reserved Yataverse port 8788 at ${path}`,
      );
    }
    if (FORBIDDEN_HOST_RE.test(value)) {
      violations.push(
        `GREEN_CROSS_FORBIDDEN_HOST (${GREEN_CROSS_ADR}): payload references excluded host at ${path}`,
      );
    }
    return violations;
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      violations.push(...scanForCredentialLeaks(value[i], `${path}[${i}]`));
    }
    return violations;
  }

  if (value !== null && typeof value === "object") {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      const normalizedKey = key.toLowerCase().replace(/[^a-z0-9_]/g, "");
      if (FORBIDDEN_CREDENTIAL_KEYS.has(normalizedKey)) {
        violations.push(
          `CREDENTIAL_CARD_VIOLATION (${CREDENTIAL_CARDS_ADR}): forbidden raw credential field "${key}" at ${path}.${key}`,
        );
      }
      violations.push(...scanForCredentialLeaks(nested, `${path}.${key}`));
    }
  }

  return violations;
}

// ── Domain analytics (exact parity with src/hirameki/methods/analyze.cljk) ───

export function computeChokepointRisk(topShare: number): ChokepointRisk {
  if (topShare >= 60) return "critical";
  if (topShare >= 40) return "high";
  if (topShare >= 25) return "moderate";
  return "low";
}

export function computeReleaseReadiness(
  expiredShare: number,
  expiringSoonShare: number,
  openLicenseShare: number,
): number {
  return round3(clamp01(expiredShare + 0.5 * expiringSoonShare + 0.4 * openLicenseShare));
}

export function computeExclusivityLoad(topAssigneeShare: number, essentiality: number): number {
  return round3((topAssigneeShare / 100) * (0.5 + 0.5 * essentiality));
}

export function computeRoute(
  exclusivityLoad: number,
  releaseReadiness: number,
  openLicenseShare: number,
): RouteKind {
  if (exclusivityLoad >= 0.35) return "de-monopolization";
  if (releaseReadiness >= 0.5) return "release";
  if (openLicenseShare >= 0.2 || exclusivityLoad >= 0.1) return "open-license";
  return "monitor";
}

export function analyzeFieldRow(
  row: SeedFieldRow,
  charterFlags?: {
    infringementVerdict?: boolean;
    ftoOpinion?: boolean;
    equitySignal?: boolean;
    designAround?: boolean;
    personInventorTargeted?: boolean;
  },
): AnalyzedField {
  if (charterFlags?.infringementVerdict) {
    throw new HiramekiCharterRefusalError(
      "G1",
      ":hirameki/infringement-verdict is unrepresentable (release map only)",
    );
  }
  if (charterFlags?.ftoOpinion) {
    throw new HiramekiCharterRefusalError(
      "G1",
      ":hirameki/fto-opinion is unrepresentable (not legal advice)",
    );
  }
  if (charterFlags?.equitySignal) {
    throw new HiramekiCharterRefusalError(
      "G3",
      ":hirameki/equity-signal is unrepresentable (disclosed facts only, never a forecast)",
    );
  }
  if (charterFlags?.designAround) {
    throw new HiramekiCharterRefusalError(
      "G4",
      ":hirameki.patent/design-around is unrepresentable (lawful release only)",
    );
  }
  if (charterFlags?.personInventorTargeted) {
    throw new HiramekiCharterRefusalError(
      "G6",
      ":hirameki.inventor/person is unrepresentable (org-level aggregate only)",
    );
  }

  const named = row.assignees.filter(([assignee]) => assignee !== "other");
  let topAssignee = "none";
  let topAssigneeShare = 0;
  for (const [assignee, share] of named) {
    if (share > topAssigneeShare) {
      topAssignee = assignee;
      topAssigneeShare = share;
    }
  }
  const namedHhi = round3(
    named.reduce((acc, [, share]) => acc + share * share, 0) / 10000,
  );
  const chokepointRisk = computeChokepointRisk(topAssigneeShare);
  const rawLoad = (topAssigneeShare / 100) * (0.5 + 0.5 * row.essentiality);
  const rawReadiness = clamp01(
    row.expiredShare + 0.5 * row.expiringSoonShare + 0.4 * row.openLicenseShare,
  );
  const route = computeRoute(rawLoad, rawReadiness, row.openLicenseShare);

  return {
    ...row,
    topAssignee,
    topAssigneeShare,
    namedHhi,
    chokepointRisk,
    exclusivityLoad: round3(rawLoad),
    releaseReadiness: round3(rawReadiness),
    route,
  };
}

export function computeYearsToExpiry(
  filingYear: number,
  termYears: number,
  refYear: number = DEFAULT_REF_YEAR,
): number {
  return filingYear + termYears - refYear;
}

export function computeReleaseStatus(
  status: PatentStatus,
  yearsToExpiry: number,
): ReleaseStatus {
  if (status === "pending") return "pending";
  if (status === "expired" || status === "public-domain") return "public-domain";
  if (status === "lapsed" || status === "withdrawn") return "lapsed-released";
  if (yearsToExpiry <= 0) return "public-domain";
  if (yearsToExpiry <= 3) return "expiring-soon";
  return "in-force";
}

export function analyzePatentRow(
  row: SeedPatentRow,
  refYear: number = DEFAULT_REF_YEAR,
  charterFlags?: {
    patentImposesOn?: boolean;
    designAround?: boolean;
    personInventorData?: boolean;
  },
): AnalyzedPatent {
  if (charterFlags?.patentImposesOn) {
    throw new HiramekiCharterRefusalError(
      "G2",
      ":hirameki.patent/imposes-on is unrepresentable (patent is the gated object, never a holder)",
    );
  }
  if (charterFlags?.designAround) {
    throw new HiramekiCharterRefusalError(
      "G4",
      ":hirameki.patent/design-around is unrepresentable (lawful release only)",
    );
  }
  if (charterFlags?.personInventorData) {
    throw new HiramekiCharterRefusalError(
      "G6",
      ":hirameki.inventor/person is unrepresentable (no person-level inventor data)",
    );
  }

  const yearsToExpiry = computeYearsToExpiry(row.filingYear, row.termYears, refYear);
  const releaseStatus = computeReleaseStatus(row.status, yearsToExpiry);

  return {
    ...row,
    yearsToExpiry,
    releaseStatus,
  };
}

export function computeSectionAggregates(
  fields: readonly AnalyzedField[],
): SectionAggregateResult[] {
  const bySection = new Map<CpcSection, AnalyzedField[]>();
  for (const sec of CPC_SECTIONS) {
    bySection.set(sec, []);
  }
  for (const field of fields) {
    const list = bySection.get(field.cpcSection);
    if (list) list.push(field);
  }

  return CPC_SECTIONS.map((sec) => {
    const rows = bySection.get(sec) ?? [];
    const fieldCount = rows.length;
    const meanExclusivityLoad =
      fieldCount === 0
        ? 0
        : round3(rows.reduce((sum, r) => sum + r.exclusivityLoad, 0) / fieldCount);
    const releaseRoutedCount = rows.filter((r) => r.route === "release").length;
    return {
      sectionId: sec,
      sectionName: CPC_SECTION_NAMES[sec],
      fieldCount,
      meanExclusivityLoad,
      releaseRoutedCount,
      isCovered: fieldCount > 0,
    };
  });
}

// ── EDN parsers for repo artifacts ───────────────────────────────────────────

function extractEdnMaps(ednText: string): string[] {
  const maps: string[] = [];
  let depth = 0;
  let inString = false;
  let escaped = false;
  let start = -1;

  for (let i = 0; i < ednText.length; i += 1) {
    const ch = ednText[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }
    if (ch === "{") {
      if (depth === 0) start = i;
      depth += 1;
    } else if (ch === "}") {
      depth -= 1;
      if (depth === 0 && start !== -1) {
        maps.push(ednText.slice(start, i + 1));
        start = -1;
      }
    }
  }
  return maps;
}

function readEdnString(mapText: string, key: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`${escapedKey}\\s+"((?:[^"\\\\]|\\\\.)*)"`);
  const match = re.exec(mapText);
  if (!match) return "";
  return match[1].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
}

function readEdnKeyword(mapText: string, key: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`${escapedKey}\\s+:([A-Za-z0-9._/-]+)`);
  return re.exec(mapText)?.[1] ?? "";
}

function readEdnNumber(mapText: string, key: string, fallback = 0): number {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`${escapedKey}\\s+(-?\\d+(?:\\.\\d+)?)`);
  const match = re.exec(mapText);
  return match ? Number(match[1]) : fallback;
}

export function parseSeedEdn(ednText: string): {
  fields: SeedFieldRow[];
  patents: SeedPatentRow[];
} {
  const maps = extractEdnMaps(ednText);
  const fields: SeedFieldRow[] = [];
  const patents: SeedPatentRow[] = [];

  for (const mapText of maps) {
    if (mapText.includes(":hirameki.field/type :field")) {
      const assigneesRaw = readEdnString(mapText, ":hirameki.field/assignees");
      const assignees: Array<[string, number]> = [];
      for (const m of assigneesRaw.matchAll(/\[:([a-z0-9-]+)\s+(\d+)\]/g)) {
        assignees.push([m[1], Number(m[2])]);
      }
      const secRaw = readEdnKeyword(mapText, ":hirameki.field/cpc-section");
      const sourcingRaw = readEdnKeyword(mapText, ":hirameki.field/sourcing") || "representative";
      fields.push({
        id: readEdnString(mapText, ":hirameki.field/id"),
        name: readEdnString(mapText, ":hirameki.field/name"),
        cpcSection: secRaw as CpcSection,
        cpcSubclass: readEdnString(mapText, ":hirameki.field/cpc-subclass"),
        patentsEst: readEdnNumber(mapText, ":hirameki.field/patents-est"),
        assignees,
        essentiality: readEdnNumber(mapText, ":hirameki.field/essentiality"),
        expiredShare: readEdnNumber(mapText, ":hirameki.field/expired-share"),
        expiringSoonShare: readEdnNumber(mapText, ":hirameki.field/expiring-soon-share"),
        openLicenseShare: readEdnNumber(mapText, ":hirameki.field/open-license-share"),
        refYear: readEdnNumber(mapText, ":hirameki.field/ref-year", DEFAULT_REF_YEAR),
        sourcing: sourcingRaw as SourcingMode,
        note: readEdnString(mapText, ":hirameki.field/note"),
      });
    } else if (mapText.includes(":hirameki.patent/type :patent")) {
      const statusRaw = readEdnKeyword(mapText, ":hirameki.patent/status") || "granted";
      const openLicRaw = readEdnKeyword(mapText, ":hirameki.patent/open-license") || "none";
      const jurisRaw = readEdnKeyword(mapText, ":hirameki.patent/jurisdiction") || "us";
      const sourcingRaw = readEdnKeyword(mapText, ":hirameki.patent/sourcing") || "representative";
      patents.push({
        id: readEdnString(mapText, ":hirameki.patent/id"),
        title: readEdnString(mapText, ":hirameki.patent/title"),
        jurisdiction: jurisRaw as PatentJurisdiction,
        field: readEdnString(mapText, ":hirameki.patent/field"),
        assignee: readEdnKeyword(mapText, ":hirameki.patent/assignee"),
        filingYear: readEdnNumber(mapText, ":hirameki.patent/filing-year"),
        grantYear: readEdnNumber(mapText, ":hirameki.patent/grant-year", 0),
        termYears: readEdnNumber(mapText, ":hirameki.patent/term-years", 20),
        status: statusRaw as PatentStatus,
        openLicense: openLicRaw as OpenLicenseKind,
        essentiality: readEdnNumber(mapText, ":hirameki.patent/essentiality"),
        sourcing: sourcingRaw as SourcingMode,
        note: readEdnString(mapText, ":hirameki.patent/note"),
      });
    }
  }

  return { fields, patents };
}

export function parseOntologyEdn(ednText: string): ParsedHiramekiOntologyEdn {
  const ontologyId = /:ontology\/id\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const ontologyVersion = /:ontology\/version\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const unrepBlock = /:hirameki\.ontology\/unrepresentable\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const unrepresentable = Array.from(unrepBlock.matchAll(/"([^"]+)"/g), (m) => m[1]);
  const allUnrepresentableDeclared = UNREPRESENTABLE_PREDICATES.every((pred) =>
    unrepresentable.includes(pred),
  );

  const statusBlock = /:hirameki\.ontology\/patent-status\s+#\{([^}]+)\}/.exec(ednText)?.[1] ?? "";
  const patentStatuses = Array.from(statusBlock.matchAll(/:([a-z0-9-]+)/g), (m) => m[1]);

  return {
    ontologyId,
    ontologyVersion,
    unrepresentable,
    allUnrepresentableDeclared,
    patentStatuses,
    sha256: sha256Hex(ednText),
  };
}

export function parseManifestEdn(ednText: string): ParsedHiramekiManifest {
  const actorId = /:actor\/id\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const actorGlyph = /:actor\/glyph\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const actorDomain = /:actor\/domain\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const status = /:actor\/status\s+:([a-z0-9-]+)/.exec(ednText)?.[1] ?? "";
  const primaryAdr = /:actor\/adr\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const riderVersion = /:rider\/version\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";

  const gatesBlock = /:actor\/gates\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const gates: Array<{ id: string; name: string; rule: string }> = [];
  for (const m of gatesBlock.matchAll(
    /\{:gate\/id\s+"([^"]+)"\s+:gate\/name\s+"([^"]+)"\s+:gate\/rule\s+"([^"]+)"\}/g,
  )) {
    gates.push({ id: m[1], name: m[2], rule: m[3] });
  }
  const gateIds = new Set(gates.map((g) => g.id));
  const allNineGatesPresent = HIRAMEKI_CHARTER_GATES.every((code) => gateIds.has(code));

  const nonGoalsBlock = /:actor\/non-goals\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const nonGoalIds = Array.from(nonGoalsBlock.matchAll(/:n\/id\s+"([^"]+)"/g), (m) => m[1]);
  const allFiveNonGoalsPresent = ["N1", "N2", "N3", "N4", "N5"].every((id) =>
    nonGoalIds.includes(id),
  );

  const datasetRepository = /:dataset\/repository\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const datasetRevision = /:dataset\/revision\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const datasetSubstrate = /:dataset\/substrate\s+:([a-z0-9-]+)/.exec(ednText)?.[1] ?? "";
  const datasetContentAddressed =
    /:dataset\/content-addressed\s+:([a-z0-9-]+)/.exec(ednText)?.[1] ?? "";

  const artifactsBlock = /:dataset\/artifacts\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const datasetArtifacts: ParsedDatasetArtifact[] = [];
  for (const mapText of extractEdnMaps(artifactsBlock)) {
    const fileName = readEdnString(mapText, ":file");
    if (!fileName) continue;
    datasetArtifacts.push({
      fileName,
      bytes: readEdnNumber(mapText, ":bytes", 0),
      cidv1: readEdnString(mapText, ":cid"),
    });
  }

  const substrateCidv1 = /:cidv1\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";

  return {
    actorId,
    actorGlyph,
    actorDomain,
    status,
    primaryAdr,
    riderVersion,
    gates,
    allNineGatesPresent,
    nonGoalIds,
    allFiveNonGoalsPresent,
    datasetRepository,
    datasetRevision,
    datasetSubstrate,
    datasetContentAddressed,
    datasetArtifacts,
    substrateCidv1,
    sha256: sha256Hex(ednText),
  };
}

export function loadHiramekiRepoArtifacts(
  repoRoot: string = defaultRepoRoot,
): LoadedHiramekiRepoArtifacts {
  const errors: string[] = [];

  const manifestRaw = readFileSync(join(repoRoot, "manifest.edn"), "utf8");
  const manifest = parseManifestEdn(manifestRaw);
  if (manifest.actorId !== HIRAMEKI_ACTOR_ID) {
    errors.push(`manifest.edn :actor/id expected "${HIRAMEKI_ACTOR_ID}", got "${manifest.actorId}"`);
  }
  if (manifest.actorGlyph !== HIRAMEKI_ACTOR_GLYPH) {
    errors.push(
      `manifest.edn :actor/glyph expected "${HIRAMEKI_ACTOR_GLYPH}", got "${manifest.actorGlyph}"`,
    );
  }
  if (manifest.actorDomain !== HIRAMEKI_ACTOR_DOMAIN) {
    errors.push(
      `manifest.edn :actor/domain expected "${HIRAMEKI_ACTOR_DOMAIN}", got "${manifest.actorDomain}"`,
    );
  }
  if (!manifest.allNineGatesPresent) {
    errors.push(
      `manifest.edn missing G1-G9 charter gates: got [${manifest.gates.map((g) => g.id).join(", ")}]`,
    );
  }
  if (!manifest.allFiveNonGoalsPresent) {
    errors.push(`manifest.edn missing N1-N5 non-goals: got [${manifest.nonGoalIds.join(", ")}]`);
  }
  if (manifest.datasetRepository !== HIRAMEKI_DATASET_REPOSITORY) {
    errors.push(`manifest.edn unexpected dataset repository "${manifest.datasetRepository}"`);
  }
  if (manifest.datasetRevision !== HIRAMEKI_DATASET_REVISION) {
    errors.push(`manifest.edn unexpected dataset revision "${manifest.datasetRevision}"`);
  }
  if (manifest.substrateCidv1 !== HIRAMEKI_SUBSTRATE_CIDV1) {
    errors.push(`manifest.edn unexpected substrate cidv1 "${manifest.substrateCidv1}"`);
  }

  const ontologyRaw = readFileSync(join(repoRoot, "kotoba/ontology.hirameki.edn"), "utf8");
  const ontologyEdn = parseOntologyEdn(ontologyRaw);
  if (ontologyEdn.ontologyId !== HIRAMEKI_ACTOR_ID) {
    errors.push(`kotoba/ontology.hirameki.edn unexpected :ontology/id "${ontologyEdn.ontologyId}"`);
  }
  if (!ontologyEdn.allUnrepresentableDeclared) {
    errors.push("kotoba/ontology.hirameki.edn missing one or more unrepresentable predicates");
  }

  const seedRaw = readFileSync(join(repoRoot, "kotoba/seed.edn"), "utf8");
  const seedSha256 = sha256Hex(seedRaw);
  const { fields, patents } = parseSeedEdn(seedRaw);
  if (fields.length < 11) {
    errors.push(`kotoba/seed.edn expected >= 11 technology fields, got ${fields.length}`);
  }
  if (patents.length < 7) {
    errors.push(`kotoba/seed.edn expected >= 7 exemplar patents, got ${patents.length}`);
  }

  const schemaRaw = readFileSync(join(repoRoot, "schema.edn"), "utf8");
  const schemaEdnSha256 = sha256Hex(schemaRaw);
  const schemaIdents = Array.from(schemaRaw.matchAll(/:ident\s+(:[a-z0-9./-]+)/g), (m) => m[1]);
  const schemaAttributeCount = schemaIdents.length;
  const schemaHasUnrepresentable = UNREPRESENTABLE_PREDICATES.some((pred) =>
    schemaIdents.includes(pred),
  );
  if (schemaAttributeCount < 30) {
    errors.push(`schema.edn expected >= 30 attribute definitions, got ${schemaAttributeCount}`);
  }
  if (schemaHasUnrepresentable) {
    errors.push("schema.edn contains an unrepresentable predicate");
  }

  const kotobaAppRaw = readFileSync(join(repoRoot, "kotoba.app.edn"), "utf8");
  const kotobaApp = {
    name: /:kotoba\.app\/name\s+"([^"]+)"/.exec(kotobaAppRaw)?.[1] ?? "",
    version: /:kotoba\.app\/version\s+"([^"]+)"/.exec(kotobaAppRaw)?.[1] ?? "",
    topic: /:topic\s+"([^"]+)"/.exec(kotobaAppRaw)?.[1] ?? "",
  };
  if (
    kotobaApp.name !== HIRAMEKI_ACTOR_ID ||
    kotobaApp.version !== HIRAMEKI_KOTOBA_APP_VERSION ||
    kotobaApp.topic !== HIRAMEKI_KSE_TOPIC
  ) {
    errors.push(`kotoba.app.edn unexpected app metadata: ${JSON.stringify(kotobaApp)}`);
  }

  const analyzeRaw = readFileSync(join(repoRoot, "src/hirameki/methods/analyze.cljk"), "utf8");
  const analyzeChecks = {
    hasTopAssigneeShare: /\(defn\s+top-assignee-share\b/.test(analyzeRaw),
    hasNamedHhi: /\(defn\s+named-hhi\b/.test(analyzeRaw),
    hasChokepointRisk: /\(defn\s+chokepoint-risk\b/.test(analyzeRaw),
    hasReleaseReadiness: /\(defn\s+release-readiness\b/.test(analyzeRaw),
    hasExclusivityLoad: /\(defn\s+exclusivity-load\b/.test(analyzeRaw),
    hasRoute: /\(defn\s+route\b/.test(analyzeRaw),
    hasReleaseStatus: /\(defn\s+release-status\b/.test(analyzeRaw),
    hasDatoms: /\(defn\s+datoms\b/.test(analyzeRaw),
  };
  for (const [k, ok] of Object.entries(analyzeChecks)) {
    if (!ok) {
      errors.push(`src/hirameki/methods/analyze.cljk failed structural check: ${k}`);
    }
  }

  const appPkg = JSON.parse(readFileSync(join(repoRoot, "app/package.json"), "utf8")) as {
    version?: string;
    itonami?: { id?: string; title?: string; storageKey?: string };
  };
  const app = {
    id: appPkg.itonami?.id ?? "",
    title: appPkg.itonami?.title ?? "",
    storageKey: appPkg.itonami?.storageKey ?? "",
    version: appPkg.version ?? "",
  };
  if (app.id !== APP_IDENTIFIER) {
    errors.push(`app/package.json itonami.id expected "${APP_IDENTIFIER}", got "${app.id}"`);
  }

  let sdkManifest = {
    ontologySha256: "",
    sdkTreeSha256: "",
    sdkSha256: "",
    fileCount: 0,
  };
  const manifestJsonPath = join(repoRoot, "osdk/sdk-manifest.json");
  if (existsSync(manifestJsonPath)) {
    const parsed = JSON.parse(readFileSync(manifestJsonPath, "utf8")) as Partial<
      typeof sdkManifest
    >;
    sdkManifest = {
      ontologySha256: String(parsed.ontologySha256 ?? ""),
      sdkTreeSha256: String(parsed.sdkTreeSha256 ?? ""),
      sdkSha256: String(parsed.sdkSha256 ?? ""),
      fileCount: Number(parsed.fileCount ?? 0),
    };
  } else {
    errors.push("osdk/sdk-manifest.json is missing");
  }

  return {
    repoRoot,
    manifest,
    ontologyEdn,
    seedSha256,
    schemaEdnSha256,
    schemaAttributeCount,
    schemaHasUnrepresentable,
    kotobaApp,
    fields,
    patents,
    analyzeChecks,
    app,
    sdkManifest,
    errors,
  };
}

function validateDomainParameters(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
  mode: ExecutionMode,
  objects: Record<string, Record<string, StoredObject>>,
  artifacts: LoadedHiramekiRepoArtifacts,
): string[] {
  const failures: string[] = [];

  if (artifacts.errors.length > 0) {
    failures.push(`REPO_ARTIFACT_ERRORS: ${artifacts.errors.join("; ")}`);
  }

  failures.push(...scanForCredentialLeaks(parameters, `actions.${actionApiName}.parameters`));

  if (parameters.egressPermitted !== false) {
    failures.push(
      `GREEN_CROSS_EGRESS_DENIED (${GREEN_CROSS_ADR}): egressPermitted must be false (fail-closed)`,
    );
  }

  const executionMode = String(parameters.executionMode ?? "");
  if (executionMode !== mode) {
    failures.push(
      `EXECUTION_MODE_MISMATCH: parameter executionMode="${executionMode}" must match request mode "${mode}"`,
    );
  }

  if (mode === "VALIDATE_ONLY" && parameters.dryRunVerified !== false) {
    failures.push("DRY_RUN_FLAG_INVALID: VALIDATE_ONLY must pass dryRunVerified=false");
  }
  if (mode === "VALIDATE_AND_EXECUTE" && parameters.dryRunVerified !== true) {
    failures.push(
      "DRY_RUN_FLAG_INVALID: VALIDATE_AND_EXECUTE must pass dryRunVerified=true after VALIDATE_ONLY",
    );
  }

  const status = String(parameters.status ?? "");
  if (!(OPERATION_STATUSES as readonly string[]).includes(status)) {
    failures.push(`INVALID_STATUS: "${status}" is not an allowed status`);
  }

  const verifiedAt = String(parameters.verifiedAt ?? "");
  if (!ISO_TS_RE.test(verifiedAt)) {
    failures.push(`INVALID_TIMESTAMP: verifiedAt "${verifiedAt}" must be ISO-8601 UTC`);
  }

  if (actionApiName === "record-field-observation") {
    const snapshotId = String(parameters.snapshotId ?? "");
    if (!objects.ReleaseMapSnapshot?.[snapshotId]) {
      failures.push(`UNKNOWN_SNAPSHOT: "${snapshotId}" does not exist`);
    }
    const cpcSection = String(parameters.cpcSection ?? "");
    if (!(CPC_SECTIONS as readonly string[]).includes(cpcSection)) {
      failures.push(`INVALID_CPC_SECTION: "${cpcSection}"`);
    }
    if (parameters.infringementVerdict !== false) {
      failures.push("G1_UNREPRESENTABLE: :hirameki/infringement-verdict must be false");
    }
    if (parameters.ftoOpinion !== false) {
      failures.push("G1_UNREPRESENTABLE: :hirameki/fto-opinion must be false");
    }
    if (parameters.equitySignal !== false) {
      failures.push("G3_UNREPRESENTABLE: :hirameki/equity-signal must be false");
    }
    if (parameters.designAround !== false) {
      failures.push("G4_UNREPRESENTABLE: :hirameki.patent/design-around must be false");
    }
    if (parameters.personInventorTargeted !== false) {
      failures.push("G6_UNREPRESENTABLE: :hirameki.inventor/person must be false");
    }

    const topShare = Number(parameters.topAssigneeShare ?? -1);
    const essentiality = Number(parameters.essentiality ?? -1);
    const expiredShare = Number(parameters.expiredShare ?? -1);
    const expiringSoonShare = Number(parameters.expiringSoonShare ?? -1);
    const openLicenseShare = Number(parameters.openLicenseShare ?? -1);
    const namedHhi = Number(parameters.namedHhi ?? -1);

    if (!Number.isInteger(topShare) || topShare < 0 || topShare > 100) {
      failures.push(`INVALID_TOP_SHARE: ${topShare} must be integer 0..100`);
    }
    for (const [k, v] of [
      ["essentiality", essentiality],
      ["expiredShare", expiredShare],
      ["expiringSoonShare", expiringSoonShare],
      ["openLicenseShare", openLicenseShare],
      ["namedHhi", namedHhi],
    ] as const) {
      if (!Number.isFinite(v) || v < 0 || v > 1) {
        failures.push(`INVALID_UNIT_INTERVAL_${k}: ${v} must be within 0..1`);
      }
    }

    const expectedChokepoint = computeChokepointRisk(topShare);
    if (parameters.chokepointRisk !== expectedChokepoint) {
      failures.push(
        `CHOKEPOINT_MISMATCH: expected "${expectedChokepoint}" for topAssigneeShare=${topShare}`,
      );
    }
    const expectedLoad = computeExclusivityLoad(topShare, essentiality);
    if (Math.abs(Number(parameters.exclusivityLoad ?? -1) - expectedLoad) > 0.002) {
      failures.push(`EXCLUSIVITY_LOAD_MISMATCH: expected ${expectedLoad}`);
    }
    const expectedReadiness = computeReleaseReadiness(
      expiredShare,
      expiringSoonShare,
      openLicenseShare,
    );
    if (Math.abs(Number(parameters.releaseReadiness ?? -1) - expectedReadiness) > 0.002) {
      failures.push(`RELEASE_READINESS_MISMATCH: expected ${expectedReadiness}`);
    }
    const expectedRoute = computeRoute(expectedLoad, expectedReadiness, openLicenseShare);
    if (parameters.route !== expectedRoute) {
      failures.push(`ROUTE_MISMATCH: expected "${expectedRoute}", got "${String(parameters.route)}"`);
    }
    const sourcing = String(parameters.sourcing ?? "");
    if (!(SOURCING_MODES as readonly string[]).includes(sourcing)) {
      failures.push(`INVALID_SOURCING: "${sourcing}"`);
    }
  } else if (actionApiName === "record-patent-release-clock") {
    const fieldId = String(parameters.fieldId ?? "");
    if (!objects.TechnologyField?.[fieldId]) {
      failures.push(`UNKNOWN_TECHNOLOGY_FIELD: "${fieldId}" does not exist`);
    }
    if (parameters.patentImposesOn !== false) {
      failures.push("G2_UNREPRESENTABLE: :hirameki.patent/imposes-on must be false");
    }
    if (parameters.designAround !== false) {
      failures.push("G4_UNREPRESENTABLE: :hirameki.patent/design-around must be false");
    }
    if (parameters.personInventorData !== false) {
      failures.push("G6_UNREPRESENTABLE: :hirameki.inventor/person must be false");
    }
    const jurisdiction = String(parameters.jurisdiction ?? "");
    if (!(PATENT_JURISDICTIONS as readonly string[]).includes(jurisdiction)) {
      failures.push(`INVALID_JURISDICTION: "${jurisdiction}"`);
    }
    const patentStatus = String(parameters.patentStatus ?? "");
    if (!(PATENT_STATUSES as readonly string[]).includes(patentStatus)) {
      failures.push(`INVALID_PATENT_STATUS: "${patentStatus}"`);
    }
    const openLicense = String(parameters.openLicense ?? "");
    if (!(OPEN_LICENSE_KINDS as readonly string[]).includes(openLicense)) {
      failures.push(`INVALID_OPEN_LICENSE: "${openLicense}"`);
    }
    const releaseStatus = String(parameters.releaseStatus ?? "");
    if (!(RELEASE_STATUSES as readonly string[]).includes(releaseStatus)) {
      failures.push(`INVALID_RELEASE_STATUS: "${releaseStatus}"`);
    }
    const yearsToExpiry = Number(parameters.yearsToExpiry);
    const expectedRelease = computeReleaseStatus(patentStatus as PatentStatus, yearsToExpiry);
    if (releaseStatus !== expectedRelease) {
      failures.push(
        `RELEASE_STATUS_MISMATCH: expected "${expectedRelease}" for status=${patentStatus}, yearsToExpiry=${yearsToExpiry}`,
      );
    }
  } else if (actionApiName === "evaluate-hirameki-charter-gate") {
    const gateCode = String(parameters.gateCode ?? "");
    const snapshotId = String(parameters.snapshotId ?? "");
    if (!(HIRAMEKI_CHARTER_GATES as readonly string[]).includes(gateCode)) {
      failures.push(`INVALID_GATE_CODE: "${gateCode}" must be one of G1..G9`);
    }
    if (!objects.ReleaseMapSnapshot?.[snapshotId]) {
      failures.push(`UNKNOWN_SNAPSHOT: "${snapshotId}" does not exist`);
    }
    if (parameters.actorId !== HIRAMEKI_ACTOR_ID) {
      failures.push(`INVALID_ACTOR_ID: expected "${HIRAMEKI_ACTOR_ID}"`);
    }
    if (parameters.appIdentifier !== APP_IDENTIFIER) {
      failures.push(`INVALID_APP_IDENTIFIER: expected "${APP_IDENTIFIER}"`);
    }
    if (parameters.unrepresentableEnforced !== true) {
      failures.push("G1_G6_UNREPRESENTABLE_REQUIRED: unrepresentableEnforced must be true");
    }
    if (parameters.reviewedProvidersOnly !== true) {
      failures.push(
        `GREEN_CROSS_UNREVIEWED_PROVIDER (${GREEN_CROSS_ADR}): reviewedProvidersOnly must be true`,
      );
    }
    if (parameters.passed !== true) {
      failures.push(`CHARTER_GATE_FAILED (${gateCode}): gate evaluation did not pass`);
    }
    if (parameters.greenCrossAdr !== GREEN_CROSS_ADR) {
      failures.push(`GREEN_CROSS_ADR_MISMATCH: expected "${GREEN_CROSS_ADR}"`);
    }
    if (parameters.credentialCardsAdr !== CREDENTIAL_CARDS_ADR) {
      failures.push(`CREDENTIAL_CARDS_ADR_MISMATCH: expected "${CREDENTIAL_CARDS_ADR}"`);
    }
  } else if (actionApiName === "record-hirameki-gate-receipt") {
    const gateId = String(parameters.gateId ?? "");
    const snapshotId = String(parameters.snapshotId ?? "");
    if (!objects.HiramekiCharterGate?.[gateId]) {
      failures.push(`UNKNOWN_CHARTER_GATE: "${gateId}" does not exist`);
    }
    if (!objects.ReleaseMapSnapshot?.[snapshotId]) {
      failures.push(`UNKNOWN_SNAPSHOT: "${snapshotId}" does not exist`);
    }
    const plane = String(parameters.executionPlane ?? "");
    if (!(EXECUTION_PLANES as readonly string[]).includes(plane)) {
      failures.push(`INVALID_EXECUTION_PLANE: "${plane}"`);
    }
    if (parameters.allNineGatesPassed !== true) {
      failures.push("G1_G9_INCOMPLETE: allNineGatesPassed must be true");
    }
    if (parameters.unrepresentableVerified !== true) {
      failures.push("G1_G6_UNVERIFIED: unrepresentableVerified must be true");
    }
    if (parameters.datasetContractVerified !== true) {
      failures.push("G9_DATASET_UNVERIFIED: datasetContractVerified must be true");
    }
    if (parameters.reviewedProvidersOnly !== true) {
      failures.push(
        `GREEN_CROSS_UNREVIEWED_PROVIDER (${GREEN_CROSS_ADR}): reviewedProvidersOnly must be true`,
      );
    }
    for (const hashField of [
      "seedSha256",
      "ontologyEdnSha256",
      "sdkTreeSha256",
      "sdkSha256",
    ] as const) {
      const value = String(parameters[hashField] ?? "");
      if (!SHA256_HEX_RE.test(value)) {
        failures.push(`INVALID_SHA256_${hashField}: "${value}"`);
      }
    }
  }

  return failures;
}

function seedObjects(
  artifacts: LoadedHiramekiRepoArtifacts,
): Record<string, Record<string, StoredObject>> {
  const verifiedAt = "2026-12-12T00:00:00.000Z";
  const analyzedFields = artifacts.fields.map((f) => analyzeFieldRow(f));
  const analyzedPatents = artifacts.patents.map((p) => analyzePatentRow(p, DEFAULT_REF_YEAR));
  const sectionAggs = computeSectionAggregates(analyzedFields);
  const coveredCount = sectionAggs.filter((s) => s.isCovered).length;
  const datomCount =
    analyzedFields.length * 12 + analyzedPatents.length * 10 + coveredCount * 4;
  const datomsSha256 = sha256Hex(
    JSON.stringify(canonicalize({ fields: analyzedFields, patents: analyzedPatents, sectionAggs })),
  );

  const objects: Record<string, Record<string, StoredObject>> = {
    ReleaseMapSnapshot: {},
    CpcSectionAggregate: {},
    TechnologyField: {},
    PublicPatentRecord: {},
    DatasetArtifactContract: {},
    HiramekiCharterGate: {},
    HiramekiGateReceipt: {},
  };

  objects.ReleaseMapSnapshot[SEED_SNAPSHOT_ID] = {
    __apiName: "ReleaseMapSnapshot",
    __primaryKey: SEED_SNAPSHOT_ID,
    __title: artifacts.manifest.actorDomain || HIRAMEKI_ACTOR_DOMAIN,
    snapshotId: SEED_SNAPSHOT_ID,
    actorId: artifacts.manifest.actorId || HIRAMEKI_ACTOR_ID,
    actorGlyph: artifacts.manifest.actorGlyph || HIRAMEKI_ACTOR_GLYPH,
    actorDomain: artifacts.manifest.actorDomain || HIRAMEKI_ACTOR_DOMAIN,
    refYear: DEFAULT_REF_YEAR,
    fieldCount: analyzedFields.length,
    patentCount: analyzedPatents.length,
    sectionsCovered: coveredCount,
    sectionsTarget: CPC_SECTIONS.length,
    sectionsGap: CPC_SECTIONS.length - coveredCount,
    corpusWorldEst: WORLD_PATENTS_EST,
    datasetRevision: artifacts.manifest.datasetRevision || HIRAMEKI_DATASET_REVISION,
    datasetCidv1: artifacts.manifest.substrateCidv1 || HIRAMEKI_SUBSTRATE_CIDV1,
    datomCount,
    datomsSha256,
    seedSha256: artifacts.seedSha256,
    ontologyEdnSha256: artifacts.ontologyEdn.sha256,
    schemaEdnSha256: artifacts.schemaEdnSha256,
    manifestSha256: artifacts.manifest.sha256,
    infringementVerdict: false,
    ftoOpinion: false,
    equitySignal: false,
    patentImposesOn: false,
    designAround: false,
    personInventorData: false,
    serverHeldKey: false,
    nonMurakumoNarration: false,
    egressPermitted: false,
    dryRunVerified: true,
    executionMode: "VALIDATE_AND_EXECUTE",
    validationDigest: sha256Hex(`seed:snapshot:${SEED_SNAPSHOT_ID}`),
    status: "verified",
    verifiedAt,
  };

  for (const agg of sectionAggs) {
    objects.CpcSectionAggregate[agg.sectionId] = {
      __apiName: "CpcSectionAggregate",
      __primaryKey: agg.sectionId,
      __title: agg.sectionName,
      sectionId: agg.sectionId,
      snapshotId: SEED_SNAPSHOT_ID,
      sectionName: agg.sectionName,
      fieldCount: agg.fieldCount,
      meanExclusivityLoad: agg.meanExclusivityLoad,
      releaseRoutedCount: agg.releaseRoutedCount,
      isCovered: agg.isCovered,
      refYear: DEFAULT_REF_YEAR,
      sourcing: "representative",
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`seed:section:${agg.sectionId}`),
      status: "observed",
      verifiedAt,
    };
  }

  for (const field of analyzedFields) {
    objects.TechnologyField[field.id] = {
      __apiName: "TechnologyField",
      __primaryKey: field.id,
      __title: field.name,
      fieldId: field.id,
      snapshotId: SEED_SNAPSHOT_ID,
      name: field.name,
      cpcSection: field.cpcSection,
      cpcSubclass: field.cpcSubclass,
      patentsEst: field.patentsEst,
      topAssignee: field.topAssignee,
      topAssigneeShare: field.topAssigneeShare,
      namedHhi: field.namedHhi,
      chokepointRisk: field.chokepointRisk,
      essentiality: field.essentiality,
      expiredShare: field.expiredShare,
      expiringSoonShare: field.expiringSoonShare,
      openLicenseShare: field.openLicenseShare,
      exclusivityLoad: field.exclusivityLoad,
      releaseReadiness: field.releaseReadiness,
      route: field.route,
      refYear: field.refYear,
      sourcing: field.sourcing,
      note: field.note,
      infringementVerdict: false,
      ftoOpinion: false,
      equitySignal: false,
      designAround: false,
      personInventorTargeted: false,
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`seed:field:${field.id}`),
      status: "observed",
      verifiedAt,
    };
  }

  for (const patent of analyzedPatents) {
    objects.PublicPatentRecord[patent.id] = {
      __apiName: "PublicPatentRecord",
      __primaryKey: patent.id,
      __title: patent.title,
      patentId: patent.id,
      title: patent.title,
      jurisdiction: patent.jurisdiction,
      fieldId: patent.field,
      assignee: patent.assignee,
      filingYear: patent.filingYear,
      grantYear: patent.grantYear,
      termYears: patent.termYears,
      patentStatus: patent.status,
      openLicense: patent.openLicense,
      essentiality: patent.essentiality,
      yearsToExpiry: patent.yearsToExpiry,
      releaseStatus: patent.releaseStatus,
      sourcing: patent.sourcing,
      note: patent.note,
      patentImposesOn: false,
      designAround: false,
      personInventorData: false,
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`seed:patent:${patent.id}`),
      status: "observed",
      verifiedAt,
    };
  }

  for (let i = 0; i < artifacts.manifest.datasetArtifacts.length; i += 1) {
    const art = artifacts.manifest.datasetArtifacts[i];
    const artifactId = `${SEED_SNAPSHOT_ID}-artifact-${i + 1}`;
    objects.DatasetArtifactContract[artifactId] = {
      __apiName: "DatasetArtifactContract",
      __primaryKey: artifactId,
      __title: art.fileName,
      artifactId,
      snapshotId: SEED_SNAPSHOT_ID,
      repository: artifacts.manifest.datasetRepository || HIRAMEKI_DATASET_REPOSITORY,
      revision: artifacts.manifest.datasetRevision || HIRAMEKI_DATASET_REVISION,
      substrate: artifacts.manifest.datasetSubstrate || "git-annex-ipfs-ready",
      fileName: art.fileName,
      bytes: art.bytes,
      cidv1: art.cidv1 || artifacts.manifest.substrateCidv1 || HIRAMEKI_SUBSTRATE_CIDV1,
      contentAddressed: artifacts.manifest.datasetContentAddressed || "cidv1-raw-sha256",
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`seed:artifact:${artifactId}`),
      status: "verified",
      verifiedAt,
    };
  }

  for (const gateCode of HIRAMEKI_CHARTER_GATES) {
    const gateId = `${SEED_SNAPSHOT_ID}-gate-${gateCode}`;
    objects.HiramekiCharterGate[gateId] = {
      __apiName: "HiramekiCharterGate",
      __primaryKey: gateId,
      __title: gateCode,
      gateId,
      snapshotId: SEED_SNAPSHOT_ID,
      actorId: artifacts.manifest.actorId || HIRAMEKI_ACTOR_ID,
      actorGlyph: artifacts.manifest.actorGlyph || HIRAMEKI_ACTOR_GLYPH,
      adrId: artifacts.manifest.primaryAdr || HIRAMEKI_ACTOR_ADR,
      gateCode,
      gateName: HIRAMEKI_GATE_NAMES[gateCode],
      ruleSummary: HIRAMEKI_GATE_RULES[gateCode],
      unrepresentableEnforced:
        artifacts.ontologyEdn.allUnrepresentableDeclared && !artifacts.schemaHasUnrepresentable,
      reviewedProvidersOnly: true,
      passed: artifacts.errors.length === 0,
      greenCrossAdr: GREEN_CROSS_ADR,
      credentialCardsAdr: CREDENTIAL_CARDS_ADR,
      appIdentifier: artifacts.app.id || APP_IDENTIFIER,
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`seed:gate:${gateId}`),
      status: "evaluated",
      verifiedAt,
    };
  }

  const g9GateId = `${SEED_SNAPSHOT_ID}-gate-G9`;
  const receiptId = `${SEED_SNAPSHOT_ID}-receipt-seed`;
  objects.HiramekiGateReceipt[receiptId] = {
    __apiName: "HiramekiGateReceipt",
    __primaryKey: receiptId,
    __title: g9GateId,
    receiptId,
    gateId: g9GateId,
    snapshotId: SEED_SNAPSHOT_ID,
    executionPlane: "local-node24",
    allNineGatesPassed: artifacts.errors.length === 0,
    unrepresentableVerified:
      artifacts.ontologyEdn.allUnrepresentableDeclared && !artifacts.schemaHasUnrepresentable,
    datasetContractVerified: artifacts.manifest.datasetArtifacts.length >= 4,
    reviewedProvidersOnly: true,
    seedSha256: artifacts.seedSha256,
    ontologyEdnSha256: artifacts.ontologyEdn.sha256,
    sdkTreeSha256: artifacts.sdkManifest.sdkTreeSha256 || sha256Hex("pending-sdk-tree"),
    sdkSha256: artifacts.sdkManifest.sdkSha256 || sha256Hex("pending-sdk-all"),
    egressPermitted: false,
    dryRunVerified: true,
    executionMode: "VALIDATE_AND_EXECUTE",
    validationDigest: sha256Hex(`seed:receipt:${receiptId}`),
    status: "recorded",
    verifiedAt,
  };

  return objects;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export function createHiramekiOsdkRuntime(options?: HiramekiRuntimeOptions): HiramekiOsdkRuntime {
  const endpointUrl = options?.endpointUrl ?? "http://127.0.0.1:18497";
  assertSafeEndpoint(endpointUrl);

  const repoRoot = options?.repoRoot ?? defaultRepoRoot;
  const repoArtifacts = loadHiramekiRepoArtifacts(repoRoot);
  const metadataPath = options?.metadataPath ?? DEFAULT_METADATA_PATH;
  const metadata = JSON.parse(readFileSync(metadataPath, "utf8")) as OntologyMetadataFile;

  const actionMetaByApiName = new Map<string, { apiName: string }>();
  for (const [key, actMeta] of Object.entries(metadata.actionTypes)) {
    actionMetaByApiName.set(key, actMeta);
    actionMetaByApiName.set(actMeta.apiName, actMeta);
    const camel = actMeta.apiName.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    actionMetaByApiName.set(camel, actMeta);
  }

  let objects = seedObjects(repoArtifacts);
  if (options?.storePath && existsSync(options.storePath)) {
    const saved = JSON.parse(readFileSync(options.storePath, "utf8")) as {
      objects?: Record<string, Record<string, StoredObject>>;
    };
    if (saved.objects) {
      objects = saved.objects;
    }
  }

  const persist = () => {
    if (!options?.storePath) return;
    mkdirSync(dirname(options.storePath), { recursive: true });
    const tmpPath = `${options.storePath}.tmp`;
    writeFileSync(tmpPath, `${JSON.stringify({ objects }, null, 2)}\n`, "utf8");
    renameSync(tmpPath, options.storePath);
  };

  const validationTickets = new Map<
    string,
    { actionApiName: ActionApiName; validatedAt: string }
  >();
  const requests: Array<{ method: string; path: string; body?: unknown }> = [];

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    assertSafeEndpoint(reqUrl);
    const parsed = new URL(reqUrl);
    const pathname = parsed.pathname;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const parsedBody = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : undefined;
    requests.push({ method, path: pathname + parsed.search, body: parsedBody });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return jsonResponse({ data: [metadata.ontology] });
    }

    const objMetaMatch = pathname.match(
      /^\/api\/v2\/ontologies\/[^/]+\/objectTypes\/([^/]+)\/fullMetadata$/,
    );
    if (method === "GET" && objMetaMatch) {
      const typeName = decodeURIComponent(objMetaMatch[1]);
      const objMeta = metadata.objectTypes[typeName];
      if (!objMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectTypeNotFound" }, 404);
      }
      return jsonResponse(objMeta);
    }

    const actMetaMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actionTypes\/([^/]+)$/);
    if (method === "GET" && actMetaMatch) {
      const apiName = decodeURIComponent(actMetaMatch[1]);
      const actMeta = actionMetaByApiName.get(apiName);
      if (!actMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }
      return jsonResponse(actMeta);
    }

    const getObjMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/objects\/([^/]+)\/([^/]+)$/);
    if (method === "GET" && getObjMatch) {
      const typeName = decodeURIComponent(getObjMatch[1]);
      const pk = decodeURIComponent(getObjMatch[2]);
      const record = objects[typeName]?.[pk];
      if (!record) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectNotFound" }, 404);
      }
      return jsonResponse(record);
    }

    if (method === "POST" && pathname.endsWith("/objectSets/loadObjects")) {
      const objectSet = parsedBody?.objectSet as Record<string, unknown> | undefined;
      const pageSize = typeof parsedBody?.pageSize === "number" ? parsedBody.pageSize : 300;
      let rows: StoredObject[] = [];

      if (objectSet?.type === "base" && typeof objectSet.objectType === "string") {
        rows = Object.values(objects[objectSet.objectType] ?? {});
      } else if (objectSet?.type === "filter") {
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const where = objectSet.where as
          | { type?: string; field?: string; value?: unknown }
          | undefined;
        if (inner?.type === "base" && typeof inner.objectType === "string") {
          rows = Object.values(objects[inner.objectType] ?? {});
          if (where?.type === "eq" && typeof where.field === "string") {
            rows = rows.filter((row) => row[where.field!] === where.value);
          }
        }
      } else if (objectSet?.type === "searchAround" && typeof objectSet.link === "string") {
        const link = objectSet.link;
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const filterIds = new Set<string>();
        let sourceObjectType = "";
        if (inner?.type === "filter") {
          const base = inner.objectSet as { objectType?: string } | undefined;
          sourceObjectType = String(base?.objectType ?? "");
          const where = inner.where as { type?: string; value?: unknown } | undefined;
          if (where?.type === "eq" && typeof where.value === "string") {
            filterIds.add(where.value);
          }
        } else if (inner?.type === "base" && typeof inner.objectType === "string") {
          sourceObjectType = inner.objectType;
        }

        if (link === "technologyFields") {
          if (sourceObjectType === "CpcSectionAggregate") {
            rows = Object.values(objects.TechnologyField ?? {}).filter(
              (row) => filterIds.size === 0 || filterIds.has(String(row.cpcSection ?? "")),
            );
          } else {
            rows = Object.values(objects.TechnologyField ?? {}).filter(
              (row) => filterIds.size === 0 || filterIds.has(String(row.snapshotId ?? "")),
            );
          }
        } else if (link === "publicPatents") {
          rows = Object.values(objects.PublicPatentRecord ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.fieldId ?? "")),
          );
        } else if (link === "datasetArtifacts") {
          rows = Object.values(objects.DatasetArtifactContract ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.snapshotId ?? "")),
          );
        } else if (link === "charterGates") {
          rows = Object.values(objects.HiramekiCharterGate ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.snapshotId ?? "")),
          );
        } else if (link === "gateReceipts") {
          rows = Object.values(objects.HiramekiGateReceipt ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.gateId ?? "")),
          );
        }
      }

      const slice = rows.slice(0, pageSize);
      return jsonResponse({
        data: slice,
        totalCount: String(rows.length),
      });
    }

    const applyMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actions\/([^/]+)\/apply$/);
    if (method === "POST" && applyMatch) {
      const rawActionName = decodeURIComponent(applyMatch[1]);
      const resolvedApiName =
        rawActionName in ACTION_BINDINGS
          ? (rawActionName as ActionApiName)
          : (Object.keys(ACTION_BINDINGS) as ActionApiName[]).find(
              (kebab) =>
                kebab.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase()) === rawActionName,
            );
      const binding: ActionBinding | undefined = resolvedApiName
        ? ACTION_BINDINGS[resolvedApiName]
        : undefined;
      if (!binding || !resolvedApiName) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }

      const parameters = (parsedBody?.parameters ?? {}) as Record<string, unknown>;
      const reqOptions = (parsedBody?.options ?? {}) as { mode?: string; returnEdits?: string };
      const mode: ExecutionMode =
        reqOptions.mode === "VALIDATE_ONLY" ? "VALIDATE_ONLY" : "VALIDATE_AND_EXECUTE";

      const failures = validateDomainParameters(
        resolvedApiName,
        parameters,
        mode,
        objects,
        repoArtifacts,
      );
      const computedDigest = computeActionDigest(resolvedApiName, parameters);
      const providedDigest = String(parameters.validationDigest ?? "");
      if (providedDigest !== computedDigest) {
        failures.push(
          `VALIDATION_DIGEST_MISMATCH: expected "${computedDigest}", got "${providedDigest}"`,
        );
      }

      if (mode === "VALIDATE_AND_EXECUTE") {
        const ticket = validationTickets.get(computedDigest);
        if (!ticket || ticket.actionApiName !== resolvedApiName) {
          failures.push(
            "MISSING_VALIDATE_ONLY_TICKET: run VALIDATE_ONLY before VALIDATE_AND_EXECUTE",
          );
        }
      }

      const validation: FoundryValidationResult = {
        result: failures.length === 0 ? "VALID" : "INVALID",
        submissionCriteria:
          failures.length === 0
            ? [{ result: "VALID" }]
            : failures.map((msg) => ({ result: "INVALID", configuredFailureMessage: msg })),
        parameters: {},
      };

      if (mode === "VALIDATE_ONLY") {
        if (validation.result === "VALID") {
          validationTickets.set(computedDigest, {
            actionApiName: resolvedApiName,
            validatedAt: new Date().toISOString(),
          });
        }
        return jsonResponse({ validation });
      }

      if (validation.result === "INVALID") {
        return jsonResponse({ validation });
      }

      const objMeta = metadata.objectTypes[binding.objectType]?.objectType;
      const pk = String(parameters[binding.primaryKey] ?? "");
      const titleProp = objMeta?.titleProperty ?? binding.primaryKey;
      const stored: StoredObject = {
        ...parameters,
        __apiName: binding.objectType,
        __primaryKey: pk,
        __title: String(parameters[titleProp] ?? pk),
      };
      objects[binding.objectType][pk] = stored;
      persist();

      return jsonResponse({
        validation,
        edits: {
          type: "edits",
          edits: [{ type: "addObject", primaryKey: pk, objectType: binding.objectType }],
          addedObjectCount: 1,
          modifiedObjectsCount: 0,
          deletedObjectsCount: 0,
          addedLinksCount: 0,
          deletedLinksCount: 0,
        },
      });
    }

    return jsonResponse(
      { errorCode: "NOT_FOUND", errorName: "EndpointNotImplemented", path: pathname },
      404,
    );
  };

  const token = options?.token ?? "hirameki-etz-local-in-process-osdk-session";
  const client = createClient(endpointUrl, ONTOLOGY_RID, async () => token, undefined, fetchImpl);

  return {
    client,
    ontologyRid: ONTOLOGY_RID,
    endpointUrl,
    repoArtifacts,
    requests,
    getSnapshot: () => ({ objects: structuredClone(objects) }),
    hasValidationTicket: (digest: string) => validationTickets.has(digest),
  };
}

export {
  $Actions,
  $Interfaces,
  $Objects,
  GREEN_CROSS_POLICY,
  evaluateHiramekiCharterGate,
  recordFieldObservation,
  recordHiramekiGateReceipt,
  recordPatentReleaseClock,
};
