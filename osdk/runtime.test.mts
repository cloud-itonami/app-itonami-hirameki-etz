import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";
import test from "node:test";
import {
  APP_IDENTIFIER,
  CREDENTIAL_CARDS_ADR,
  DEFAULT_REF_YEAR,
  GREEN_CROSS_ADR,
  HIRAMEKI_ACTOR_ADR,
  HIRAMEKI_ACTOR_GLYPH,
  HIRAMEKI_ACTOR_ID,
  HIRAMEKI_CHARTER_GATES,
  HIRAMEKI_GATE_NAMES,
  HIRAMEKI_GATE_RULES,
} from "./constants.mts";
import {
  $Objects,
  HiramekiCharterRefusalError,
  SEED_SNAPSHOT_ID,
  analyzeFieldRow,
  analyzePatentRow,
  assertSafeEndpoint,
  computeActionDigest,
  createHiramekiOsdkRuntime,
  evaluateHiramekiCharterGate,
  recordFieldObservation,
  recordHiramekiGateReceipt,
  recordPatentReleaseClock,
  scanForCredentialLeaks,
} from "./runtime.mts";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

test("loads real Hirameki repo artifacts and seeds all 7 ObjectTypes and 6 LinkTypes", async () => {
  const runtime = createHiramekiOsdkRuntime();
  assert.deepEqual(runtime.repoArtifacts.errors, []);
  assert.equal(runtime.repoArtifacts.manifest.actorId, HIRAMEKI_ACTOR_ID);
  assert.equal(runtime.repoArtifacts.manifest.actorGlyph, HIRAMEKI_ACTOR_GLYPH);
  assert.equal(runtime.repoArtifacts.manifest.allNineGatesPresent, true);
  assert.equal(runtime.repoArtifacts.manifest.allFiveNonGoalsPresent, true);
  assert.equal(runtime.repoArtifacts.ontologyEdn.allUnrepresentableDeclared, true);
  assert.equal(runtime.repoArtifacts.schemaHasUnrepresentable, false);

  const snapshots = await runtime.client($Objects.ReleaseMapSnapshot).fetchPage({ $pageSize: 20 });
  const sections = await runtime.client($Objects.CpcSectionAggregate).fetchPage({ $pageSize: 20 });
  const fields = await runtime.client($Objects.TechnologyField).fetchPage({ $pageSize: 20 });
  const patents = await runtime.client($Objects.PublicPatentRecord).fetchPage({ $pageSize: 20 });
  const artifacts = await runtime
    .client($Objects.DatasetArtifactContract)
    .fetchPage({ $pageSize: 20 });
  const gates = await runtime.client($Objects.HiramekiCharterGate).fetchPage({ $pageSize: 20 });
  const receipts = await runtime.client($Objects.HiramekiGateReceipt).fetchPage({ $pageSize: 20 });

  assert.equal(snapshots.data.length, 1);
  assert.equal(sections.data.length, 9);
  assert.equal(fields.data.length, 11);
  assert.equal(patents.data.length, 7);
  assert.equal(artifacts.data.length, 4);
  assert.equal(gates.data.length, 9);
  assert.equal(receipts.data.length, 1);

  // Traverse all 6 LinkTypes
  const snapFields = await runtime
    .client($Objects.ReleaseMapSnapshot)
    .where({ snapshotId: { $eq: SEED_SNAPSHOT_ID } })
    .pivotTo("technologyFields")
    .fetchPage({ $pageSize: 20 });
  assert.equal(snapFields.data.length, 11);

  const sectionHFields = await runtime
    .client($Objects.CpcSectionAggregate)
    .where({ sectionId: { $eq: "H" } })
    .pivotTo("technologyFields")
    .fetchPage({ $pageSize: 20 });
  assert.equal(sectionHFields.data.length, 3);

  const h04wPatents = await runtime
    .client($Objects.TechnologyField)
    .where({ fieldId: { $eq: "H04W" } })
    .pivotTo("publicPatents")
    .fetchPage({ $pageSize: 20 });
  assert.equal(h04wPatents.data.length, 2);

  const snapArtifacts = await runtime
    .client($Objects.ReleaseMapSnapshot)
    .where({ snapshotId: { $eq: SEED_SNAPSHOT_ID } })
    .pivotTo("datasetArtifacts")
    .fetchPage({ $pageSize: 20 });
  assert.equal(snapArtifacts.data.length, 4);

  const snapGates = await runtime
    .client($Objects.ReleaseMapSnapshot)
    .where({ snapshotId: { $eq: SEED_SNAPSHOT_ID } })
    .pivotTo("charterGates")
    .fetchPage({ $pageSize: 20 });
  assert.equal(snapGates.data.length, 9);

  const g9Receipts = await runtime
    .client($Objects.HiramekiCharterGate)
    .where({ gateId: { $eq: `${SEED_SNAPSHOT_ID}-gate-G9` } })
    .pivotTo("gateReceipts")
    .fetchPage({ $pageSize: 20 });
  assert.equal(g9Receipts.data.length, 1);
});

test("enforces VALIDATE_ONLY non-mutating dry-run before VALIDATE_AND_EXECUTE across all 4 ActionTypes", async () => {
  const runtime = createHiramekiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;
  const verifiedAt = "2026-12-12T02:00:00.000Z";

  // 1. RecordFieldObservation: VALIDATE_AND_EXECUTE without VALIDATE_ONLY must fail closed
  const analyzedField = analyzeFieldRow({
    id: "Y02T",
    name: "Climate change mitigation in transportation",
    cpcSection: "Y",
    cpcSubclass: "Y02T",
    patentsEst: 185000,
    assignees: [
      ["toyota", 15],
      ["honda", 9],
      ["bosch", 8],
      ["other", 68],
    ],
    essentiality: 0.6,
    expiredShare: 0.36,
    expiringSoonShare: 0.24,
    openLicenseShare: 0.2,
    refYear: DEFAULT_REF_YEAR,
    sourcing: "representative",
    note: "clean transport release observation",
  });
  assert.equal(analyzedField.route, "release");

  const fieldBase = {
    fieldId: analyzedField.id,
    snapshotId: SEED_SNAPSHOT_ID,
    name: analyzedField.name,
    cpcSection: analyzedField.cpcSection,
    cpcSubclass: analyzedField.cpcSubclass,
    patentsEst: analyzedField.patentsEst,
    topAssignee: analyzedField.topAssignee,
    topAssigneeShare: analyzedField.topAssigneeShare,
    namedHhi: analyzedField.namedHhi,
    chokepointRisk: analyzedField.chokepointRisk,
    essentiality: analyzedField.essentiality,
    expiredShare: analyzedField.expiredShare,
    expiringSoonShare: analyzedField.expiringSoonShare,
    openLicenseShare: analyzedField.openLicenseShare,
    exclusivityLoad: analyzedField.exclusivityLoad,
    releaseReadiness: analyzedField.releaseReadiness,
    route: analyzedField.route,
    refYear: analyzedField.refYear,
    sourcing: analyzedField.sourcing,
    note: analyzedField.note,
    infringementVerdict: false,
    ftoOpinion: false,
    equitySignal: false,
    designAround: false,
    personInventorTargeted: false,
    egressPermitted: false,
    status: "observed" as const,
    verifiedAt,
  };
  const fieldDigest = computeActionDigest("record-field-observation", fieldBase);

  await assert.rejects(
    async () =>
      runtime.client(recordFieldObservation).applyAction(
        {
          ...fieldBase,
          dryRunVerified: true,
          executionMode: "VALIDATE_AND_EXECUTE",
          validationDigest: fieldDigest,
        },
        { $returnEdits: true },
      ),
    /ActionValidationError|INVALID|MISSING_VALIDATE_ONLY_TICKET/i,
  );
  assert.equal(runtime.getSnapshot().objects.TechnologyField[analyzedField.id], undefined);

  const fieldDry = await runtime.client(recordFieldObservation).applyAction(
    {
      ...fieldBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: fieldDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(fieldDry.result, "VALID");
  assert.equal(runtime.hasValidationTicket(fieldDigest), true);
  assert.equal(runtime.getSnapshot().objects.TechnologyField[analyzedField.id], undefined);

  const fieldExec = await runtime.client(recordFieldObservation).applyAction(
    {
      ...fieldBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: fieldDigest,
    },
    { $returnEdits: true },
  );
  assert.equal(fieldExec.type, "edits");
  assert.ok(runtime.getSnapshot().objects.TechnologyField[analyzedField.id]);

  // 2. RecordPatentReleaseClock
  const analyzedPatent = analyzePatentRow({
    id: "JP2008123456B2",
    title: "Regenerative inverter switching control",
    jurisdiction: "jp",
    field: analyzedField.id,
    assignee: "toyota",
    filingYear: 2008,
    grantYear: 2011,
    termYears: 20,
    status: "granted",
    openLicense: "pledge",
    essentiality: 0.6,
    sourcing: "representative",
    note: "expiring soon in 2028",
  });
  assert.equal(analyzedPatent.yearsToExpiry, 2);
  assert.equal(analyzedPatent.releaseStatus, "expiring-soon");

  const patentBase = {
    patentId: analyzedPatent.id,
    title: analyzedPatent.title,
    jurisdiction: analyzedPatent.jurisdiction,
    fieldId: analyzedPatent.field,
    assignee: analyzedPatent.assignee,
    filingYear: analyzedPatent.filingYear,
    grantYear: analyzedPatent.grantYear,
    termYears: analyzedPatent.termYears,
    patentStatus: analyzedPatent.status,
    openLicense: analyzedPatent.openLicense,
    essentiality: analyzedPatent.essentiality,
    yearsToExpiry: analyzedPatent.yearsToExpiry,
    releaseStatus: analyzedPatent.releaseStatus,
    sourcing: analyzedPatent.sourcing,
    note: analyzedPatent.note,
    patentImposesOn: false,
    designAround: false,
    personInventorData: false,
    egressPermitted: false,
    status: "observed" as const,
    verifiedAt,
  };
  const patentDigest = computeActionDigest("record-patent-release-clock", patentBase);
  const patentDry = await runtime.client(recordPatentReleaseClock).applyAction(
    {
      ...patentBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: patentDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(patentDry.result, "VALID");
  const patentExec = await runtime.client(recordPatentReleaseClock).applyAction(
    {
      ...patentBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: patentDigest,
    },
    { $returnEdits: true },
  );
  assert.equal(patentExec.type, "edits");
  assert.ok(runtime.getSnapshot().objects.PublicPatentRecord[analyzedPatent.id]);

  // 3. EvaluateHiramekiCharterGate
  const gateId = `${SEED_SNAPSHOT_ID}-eval-G2`;
  const gateBase = {
    gateId,
    snapshotId: SEED_SNAPSHOT_ID,
    actorId: HIRAMEKI_ACTOR_ID,
    actorGlyph: HIRAMEKI_ACTOR_GLYPH,
    adrId: HIRAMEKI_ACTOR_ADR,
    gateCode: "G2" as const,
    gateName: HIRAMEKI_GATE_NAMES.G2,
    ruleSummary: HIRAMEKI_GATE_RULES.G2,
    unrepresentableEnforced: true,
    reviewedProvidersOnly: true,
    passed: true,
    greenCrossAdr: GREEN_CROSS_ADR,
    credentialCardsAdr: CREDENTIAL_CARDS_ADR,
    appIdentifier: APP_IDENTIFIER,
    egressPermitted: false,
    status: "evaluated" as const,
    verifiedAt,
  };
  const gateDigest = computeActionDigest("evaluate-hirameki-charter-gate", gateBase);
  const gateDry = await runtime.client(evaluateHiramekiCharterGate).applyAction(
    {
      ...gateBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: gateDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(gateDry.result, "VALID");
  const gateExec = await runtime.client(evaluateHiramekiCharterGate).applyAction(
    {
      ...gateBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: gateDigest,
    },
    { $returnEdits: true },
  );
  assert.equal(gateExec.type, "edits");

  // 4. RecordHiramekiGateReceipt
  const receiptId = `${SEED_SNAPSHOT_ID}-receipt-vm-1`;
  const receiptBase = {
    receiptId,
    gateId,
    snapshotId: SEED_SNAPSHOT_ID,
    executionPlane: "awai-vm-linux" as const,
    allNineGatesPassed: true,
    unrepresentableVerified: true,
    datasetContractVerified: true,
    reviewedProvidersOnly: true,
    seedSha256: artifacts.seedSha256,
    ontologyEdnSha256: artifacts.ontologyEdn.sha256,
    sdkTreeSha256: artifacts.sdkManifest.sdkTreeSha256,
    sdkSha256: artifacts.sdkManifest.sdkSha256,
    egressPermitted: false,
    status: "recorded" as const,
    verifiedAt,
  };
  const receiptDigest = computeActionDigest("record-hirameki-gate-receipt", receiptBase);
  const receiptDry = await runtime.client(recordHiramekiGateReceipt).applyAction(
    {
      ...receiptBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: receiptDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(receiptDry.result, "VALID");
  const receiptExec = await runtime.client(recordHiramekiGateReceipt).applyAction(
    {
      ...receiptBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: receiptDigest,
    },
    { $returnEdits: true },
  );
  assert.equal(receiptExec.type, "edits");
  assert.ok(runtime.getSnapshot().objects.HiramekiGateReceipt[receiptId]);
});

test("charter gates G1-G9 fail closed on unrepresentable predicates, math drift, and egress", async () => {
  const sampleField = {
    id: "H01L",
    name: "Semiconductor devices",
    cpcSection: "H" as const,
    cpcSubclass: "H01L",
    patentsEst: 1900000,
    assignees: [["tsmc", 14], ["other", 86]] as const,
    essentiality: 0.85,
    expiredShare: 0.34,
    expiringSoonShare: 0.18,
    openLicenseShare: 0.05,
    refYear: 2026,
    sourcing: "representative" as const,
    note: "test",
  };
  const samplePatent = {
    id: "US7654321B2",
    title: "FinFET",
    jurisdiction: "us" as const,
    field: "H01L",
    assignee: "tsmc",
    filingYear: 2007,
    grantYear: 2010,
    termYears: 20,
    status: "granted" as const,
    openLicense: "none" as const,
    essentiality: 0.8,
    sourcing: "representative" as const,
    note: "",
  };

  assert.throws(
    () => analyzeFieldRow(sampleField, { infringementVerdict: true }),
    HiramekiCharterRefusalError,
  );
  assert.throws(
    () => analyzeFieldRow(sampleField, { ftoOpinion: true }),
    HiramekiCharterRefusalError,
  );
  assert.throws(
    () => analyzeFieldRow(sampleField, { equitySignal: true }),
    HiramekiCharterRefusalError,
  );
  assert.throws(
    () => analyzeFieldRow(sampleField, { designAround: true }),
    HiramekiCharterRefusalError,
  );
  assert.throws(
    () => analyzeFieldRow(sampleField, { personInventorTargeted: true }),
    HiramekiCharterRefusalError,
  );
  assert.throws(
    () => analyzePatentRow(samplePatent, 2026, { patentImposesOn: true }),
    HiramekiCharterRefusalError,
  );
  assert.throws(
    () => analyzePatentRow(samplePatent, 2026, { designAround: true }),
    HiramekiCharterRefusalError,
  );
  assert.throws(
    () => analyzePatentRow(samplePatent, 2026, { personInventorData: true }),
    HiramekiCharterRefusalError,
  );

  // Action-level fail-closed validation
  const runtime = createHiramekiOsdkRuntime();
  const verifiedAt = "2026-12-12T02:05:00.000Z";
  const analyzed = analyzeFieldRow(sampleField);
  const validFieldBase = {
    fieldId: "H01L-test",
    snapshotId: SEED_SNAPSHOT_ID,
    name: analyzed.name,
    cpcSection: analyzed.cpcSection,
    cpcSubclass: analyzed.cpcSubclass,
    patentsEst: analyzed.patentsEst,
    topAssignee: analyzed.topAssignee,
    topAssigneeShare: analyzed.topAssigneeShare,
    namedHhi: analyzed.namedHhi,
    chokepointRisk: analyzed.chokepointRisk,
    essentiality: analyzed.essentiality,
    expiredShare: analyzed.expiredShare,
    expiringSoonShare: analyzed.expiringSoonShare,
    openLicenseShare: analyzed.openLicenseShare,
    exclusivityLoad: analyzed.exclusivityLoad,
    releaseReadiness: analyzed.releaseReadiness,
    route: analyzed.route,
    refYear: analyzed.refYear,
    sourcing: analyzed.sourcing,
    note: analyzed.note,
    infringementVerdict: false,
    ftoOpinion: false,
    equitySignal: false,
    designAround: false,
    personInventorTargeted: false,
    egressPermitted: false,
    status: "observed" as const,
    verifiedAt,
  };

  const violations: Array<Partial<typeof validFieldBase>> = [
    { infringementVerdict: true },
    { ftoOpinion: true },
    { equitySignal: true },
    { designAround: true },
    { personInventorTargeted: true },
    { egressPermitted: true },
    { route: "de-monopolization" },
    { chokepointRisk: "critical" },
  ];

  for (const override of violations) {
    const candidate = { ...validFieldBase, ...override };
    const digest = computeActionDigest("record-field-observation", candidate);
    const res = await runtime.client(recordFieldObservation).applyAction(
      {
        ...candidate,
        dryRunVerified: false,
        executionMode: "VALIDATE_ONLY",
        validationDigest: digest,
      },
      { $validateOnly: true },
    );
    assert.equal(res.result, "INVALID", `Expected INVALID for ${JSON.stringify(override)}`);
  }

  // RecordPatentReleaseClock rejects G2 patentImposesOn=true and mismatched releaseStatus
  const badPatent = {
    patentId: "US-BAD-G2",
    title: "Bad patent",
    jurisdiction: "us" as const,
    fieldId: "H01L",
    assignee: "tsmc",
    filingYear: 2007,
    grantYear: 2010,
    termYears: 20,
    patentStatus: "granted" as const,
    openLicense: "none" as const,
    essentiality: 0.8,
    yearsToExpiry: 1,
    releaseStatus: "public-domain" as const,
    sourcing: "representative" as const,
    note: "",
    patentImposesOn: true,
    designAround: false,
    personInventorData: false,
    egressPermitted: false,
    status: "observed" as const,
    verifiedAt,
  };
  const badPatentDigest = computeActionDigest("record-patent-release-clock", badPatent);
  const badPatentRes = await runtime.client(recordPatentReleaseClock).applyAction(
    {
      ...badPatent,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: badPatentDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(badPatentRes.result, "INVALID");
});

test("enforces Green-Cross Security (ADR-2608130100), Credential Cards (ADR-0093), and port 8788 isolation", async () => {
  assert.throws(() => assertSafeEndpoint("http://127.0.0.1:8788"), /RESERVED_PORT_8788_VIOLATION/);
  assert.throws(
    () => assertSafeEndpoint("http://localhost:8788/api"),
    /RESERVED_PORT_8788_VIOLATION/,
  );
  assert.throws(
    () => createHiramekiOsdkRuntime({ endpointUrl: "http://127.0.0.1:8788" }),
    /RESERVED_PORT_8788_VIOLATION/,
  );
  assert.throws(
    () => assertSafeEndpoint("https://api.example.com/v2"),
    /GREEN_CROSS_EGRESS_DENIED/,
  );
  assert.throws(
    () => assertSafeEndpoint("https://app.gftd.example/v2"),
    /GREEN_CROSS_FORBIDDEN_HOST/,
  );

  const leaks = scanForCredentialLeaks({
    apiKey: "should-not-exist",
    note: `leaked ${"ghp_"}${"A".repeat(24)} and http://127.0.0.1:8788`,
  });
  assert.ok(leaks.some((msg) => msg.includes("CREDENTIAL_CARD_VIOLATION")));
  assert.ok(leaks.some((msg) => msg.includes("RESERVED_PORT_8788_VIOLATION")));

  const runtime = createHiramekiOsdkRuntime();
  const verifiedAt = "2026-12-12T02:10:00.000Z";
  const leakyGate = {
    gateId: "hirameki-leaky-gate",
    snapshotId: SEED_SNAPSHOT_ID,
    actorId: HIRAMEKI_ACTOR_ID,
    actorGlyph: HIRAMEKI_ACTOR_GLYPH,
    adrId: HIRAMEKI_ACTOR_ADR,
    gateCode: "G8" as const,
    gateName: HIRAMEKI_GATE_NAMES.G8,
    ruleSummary: `token=${"sk-"}${"X".repeat(24)}`,
    unrepresentableEnforced: true,
    reviewedProvidersOnly: false,
    passed: true,
    greenCrossAdr: GREEN_CROSS_ADR,
    credentialCardsAdr: CREDENTIAL_CARDS_ADR,
    appIdentifier: APP_IDENTIFIER,
    egressPermitted: false,
    status: "evaluated" as const,
    verifiedAt,
  };
  const digest = computeActionDigest("evaluate-hirameki-charter-gate", leakyGate);
  const res = await runtime.client(evaluateHiramekiCharterGate).applyAction(
    {
      ...leakyGate,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: digest,
    },
    { $validateOnly: true },
  );
  assert.equal(res.result, "INVALID");
  const messages = res.submissionCriteria.map((c) => c.configuredFailureMessage ?? "").join(" | ");
  assert.match(messages, /CREDENTIAL_CARD_VIOLATION/);
  assert.match(messages, /GREEN_CROSS_UNREVIEWED_PROVIDER/);
});

test("CLI supports validate, evaluate-gates, and observe-field end-to-end", () => {
  const cliPath = join(osdkDir, "cli.mts");

  const validateOut = JSON.parse(
    execFileSync(process.execPath, [cliPath, "validate"], { cwd: repoRoot, encoding: "utf8" }),
  ) as { ok: boolean; counts: { charterGates: number; technologyFields: number } };
  assert.equal(validateOut.ok, true);
  assert.equal(validateOut.counts.charterGates, HIRAMEKI_CHARTER_GATES.length);
  assert.equal(validateOut.counts.technologyFields, 11);

  const evalOut = JSON.parse(
    execFileSync(process.execPath, [cliPath, "evaluate-gates"], {
      cwd: repoRoot,
      encoding: "utf8",
    }),
  ) as { ok: boolean; evaluatedCount: number };
  assert.equal(evalOut.ok, true);
  assert.equal(evalOut.evaluatedCount, 9);

  const observeOut = JSON.parse(
    execFileSync(process.execPath, [cliPath, "observe-field"], { cwd: repoRoot, encoding: "utf8" }),
  ) as { ok: boolean; mode: string; route: string };
  assert.equal(observeOut.ok, true);
  assert.equal(observeOut.mode, "VALIDATE_AND_EXECUTE");
  assert.equal(observeOut.route, "release");
});
