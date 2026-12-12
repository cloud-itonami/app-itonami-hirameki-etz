import {
  APP_IDENTIFIER,
  CREDENTIAL_CARDS_ADR,
  DEFAULT_REF_YEAR,
  GREEN_CROSS_ADR,
  GREEN_CROSS_POLICY,
  HIRAMEKI_ACTOR_ADR,
  HIRAMEKI_ACTOR_GLYPH,
  HIRAMEKI_ACTOR_ID,
  HIRAMEKI_CHARTER_GATES,
  HIRAMEKI_GATE_NAMES,
  HIRAMEKI_GATE_RULES,
  type ExecutionPlane,
  type HiramekiCharterGateCode,
} from "./constants.mts";
import {
  $Objects,
  SEED_SNAPSHOT_ID,
  analyzeFieldRow,
  computeActionDigest,
  createHiramekiOsdkRuntime,
  evaluateHiramekiCharterGate,
  recordFieldObservation,
  recordHiramekiGateReceipt,
} from "./runtime.mts";

function parseArgs(argv: readonly string[]): {
  command: string;
  flags: Record<string, string | boolean>;
} {
  const [command = "validate", ...rest] = argv;
  const flags: Record<string, string | boolean> = {};
  for (let i = 0; i < rest.length; i += 1) {
    const token = rest[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = rest[i + 1];
      if (next && !next.startsWith("--")) {
        flags[key] = next;
        i += 1;
      } else {
        flags[key] = true;
      }
    }
  }
  return { command, flags };
}

async function runValidate() {
  const runtime = createHiramekiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;

  const snapshots = await runtime.client($Objects.ReleaseMapSnapshot).fetchPage({ $pageSize: 50 });
  const sections = await runtime.client($Objects.CpcSectionAggregate).fetchPage({ $pageSize: 50 });
  const fields = await runtime.client($Objects.TechnologyField).fetchPage({ $pageSize: 50 });
  const patents = await runtime.client($Objects.PublicPatentRecord).fetchPage({ $pageSize: 50 });
  const datasetArtifacts = await runtime
    .client($Objects.DatasetArtifactContract)
    .fetchPage({ $pageSize: 50 });
  const gates = await runtime.client($Objects.HiramekiCharterGate).fetchPage({ $pageSize: 50 });
  const receipts = await runtime.client($Objects.HiramekiGateReceipt).fetchPage({ $pageSize: 50 });

  const hSectionFields = await runtime
    .client($Objects.CpcSectionAggregate)
    .where({ sectionId: { $eq: "H" } })
    .pivotTo("technologyFields")
    .fetchPage({ $pageSize: 50 });

  const h04wPatents = await runtime
    .client($Objects.TechnologyField)
    .where({ fieldId: { $eq: "H04W" } })
    .pivotTo("publicPatents")
    .fetchPage({ $pageSize: 50 });

  const ok =
    artifacts.errors.length === 0 &&
    snapshots.data.length >= 1 &&
    sections.data.length === 9 &&
    fields.data.length >= 11 &&
    patents.data.length >= 7 &&
    datasetArtifacts.data.length >= 4 &&
    gates.data.length === 9 &&
    receipts.data.length >= 1 &&
    hSectionFields.data.length === 3 &&
    h04wPatents.data.length === 2;

  return {
    ok,
    command: "validate",
    ontologyRid: runtime.ontologyRid,
    actorId: artifacts.manifest.actorId,
    actorGlyph: artifacts.manifest.actorGlyph,
    actorDomain: artifacts.manifest.actorDomain,
    appIdentifier: artifacts.app.id,
    greenCrossPolicy: GREEN_CROSS_POLICY,
    counts: {
      releaseMapSnapshots: snapshots.data.length,
      cpcSectionAggregates: sections.data.length,
      technologyFields: fields.data.length,
      publicPatentRecords: patents.data.length,
      datasetArtifactContracts: datasetArtifacts.data.length,
      charterGates: gates.data.length,
      gateReceipts: receipts.data.length,
    },
    charterInvariants: {
      allNineManifestGatesPresent: artifacts.manifest.allNineGatesPresent,
      allFiveNonGoalsPresent: artifacts.manifest.allFiveNonGoalsPresent,
      allUnrepresentableDeclared: artifacts.ontologyEdn.allUnrepresentableDeclared,
      schemaHasUnrepresentable: artifacts.schemaHasUnrepresentable,
      schemaAttributeCount: artifacts.schemaAttributeCount,
      seedSha256: artifacts.seedSha256,
      ontologyEdnSha256: artifacts.ontologyEdn.sha256,
      manifestSha256: artifacts.manifest.sha256,
    },
    sdkManifest: artifacts.sdkManifest,
    errors: artifacts.errors,
  };
}

async function runEvaluateGates(options: {
  snapshotId: string;
  gateCodes: readonly HiramekiCharterGateCode[];
  dryRun: boolean;
}) {
  const runtime = createHiramekiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;
  const verifiedAt = new Date().toISOString();
  const results: Array<{
    gateCode: HiramekiCharterGateCode;
    gateId: string;
    mode: string;
    ok: boolean;
    validationDigest: string;
  }> = [];

  for (const gateCode of options.gateCodes) {
    const gateId = `${options.snapshotId}-eval-${gateCode}`;
    const baseParams = {
      gateId,
      snapshotId: options.snapshotId,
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
      status: "evaluated" as const,
      verifiedAt,
    };
    const validationDigest = computeActionDigest("evaluate-hirameki-charter-gate", baseParams);

    const dryRunResult = await runtime.client(evaluateHiramekiCharterGate).applyAction(
      {
        ...baseParams,
        dryRunVerified: false,
        executionMode: "VALIDATE_ONLY",
        validationDigest,
      },
      { $validateOnly: true },
    );

    if (dryRunResult.result !== "VALID" || options.dryRun) {
      results.push({
        gateCode,
        gateId,
        mode: "VALIDATE_ONLY",
        ok: dryRunResult.result === "VALID",
        validationDigest,
      });
      continue;
    }

    const execResult = await runtime.client(evaluateHiramekiCharterGate).applyAction(
      {
        ...baseParams,
        dryRunVerified: true,
        executionMode: "VALIDATE_AND_EXECUTE",
        validationDigest,
      },
      { $returnEdits: true },
    );

    results.push({
      gateCode,
      gateId,
      mode: "VALIDATE_AND_EXECUTE",
      ok: execResult.type === "edits",
      validationDigest,
    });
  }

  return {
    ok: results.length > 0 && results.every((r) => r.ok),
    command: "evaluate-gates",
    snapshotId: options.snapshotId,
    evaluatedCount: results.length,
    results,
  };
}

async function runObserveField(options: {
  fieldId: string;
  executionPlane: ExecutionPlane;
  dryRun: boolean;
}) {
  const runtime = createHiramekiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;
  const verifiedAt = new Date().toISOString();

  const analyzed = analyzeFieldRow({
    id: options.fieldId,
    name: "Photovoltaic semiconductor devices (observed)",
    cpcSection: "Y",
    cpcSubclass: options.fieldId,
    patentsEst: 210000,
    assignees: [
      ["longi", 14],
      ["jinko", 11],
      ["trina", 9],
      ["other", 66],
    ],
    essentiality: 0.6,
    expiredShare: 0.32,
    expiringSoonShare: 0.24,
    openLicenseShare: 0.22,
    refYear: DEFAULT_REF_YEAR,
    sourcing: "representative",
    note: "clean-energy PV release-readiness observation",
  });

  const fieldBase = {
    fieldId: analyzed.id,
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
  const fieldDigest = computeActionDigest("record-field-observation", fieldBase);
  const dryRes = await runtime.client(recordFieldObservation).applyAction(
    {
      ...fieldBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: fieldDigest,
    },
    { $validateOnly: true },
  );

  if (dryRes.result !== "VALID" || options.dryRun) {
    return {
      ok: dryRes.result === "VALID",
      command: "observe-field",
      mode: "VALIDATE_ONLY",
      fieldId: analyzed.id,
      route: analyzed.route,
      validationDigest: fieldDigest,
    };
  }

  const execRes = await runtime.client(recordFieldObservation).applyAction(
    {
      ...fieldBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: fieldDigest,
    },
    { $returnEdits: true },
  );

  const receiptBase = {
    receiptId: `${SEED_SNAPSHOT_ID}-receipt-${analyzed.id}`,
    gateId: `${SEED_SNAPSHOT_ID}-gate-G9`,
    snapshotId: SEED_SNAPSHOT_ID,
    executionPlane: options.executionPlane,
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
  await runtime.client(recordHiramekiGateReceipt).applyAction(
    {
      ...receiptBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: receiptDigest,
    },
    { $validateOnly: true },
  );
  const receiptExec = await runtime.client(recordHiramekiGateReceipt).applyAction(
    {
      ...receiptBase,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: receiptDigest,
    },
    { $returnEdits: true },
  );

  return {
    ok: execRes.type === "edits" && receiptExec.type === "edits",
    command: "observe-field",
    mode: "VALIDATE_AND_EXECUTE",
    fieldId: analyzed.id,
    route: analyzed.route,
    releaseReadiness: analyzed.releaseReadiness,
    exclusivityLoad: analyzed.exclusivityLoad,
    fieldDigest,
    receiptDigest,
  };
}

async function main() {
  const { command, flags } = parseArgs(process.argv.slice(2));
  const dryRun = flags["dry-run"] === true;

  if (command === "validate") {
    const result = await runValidate();
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exit(1);
    return;
  }

  if (command === "evaluate-gates") {
    const snapshotId =
      typeof flags["snapshot-id"] === "string" ? flags["snapshot-id"] : SEED_SNAPSHOT_ID;
    const gateFlag = typeof flags["gate-code"] === "string" ? flags["gate-code"] : undefined;
    const gateCodes: readonly HiramekiCharterGateCode[] = gateFlag
      ? [gateFlag as HiramekiCharterGateCode]
      : HIRAMEKI_CHARTER_GATES;
    const result = await runEvaluateGates({ snapshotId, gateCodes, dryRun });
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exit(1);
    return;
  }

  if (command === "observe-field") {
    const planeFlag =
      typeof flags.plane === "string" ? (flags.plane as ExecutionPlane) : "local-node24";
    const fieldId = typeof flags["field-id"] === "string" ? flags["field-id"] : "Y02E10";
    const result = await runObserveField({ fieldId, executionPlane: planeFlag, dryRun });
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exit(1);
    return;
  }

  console.error(
    `Unknown command "${command}". Supported commands: validate, evaluate-gates, observe-field`,
  );
  process.exit(1);
}

await main();
