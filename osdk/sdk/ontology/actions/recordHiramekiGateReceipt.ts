import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHiramekiGateReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allNineGatesPassed: {
      displayName: 'AllNineGatesPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    datasetContractVerified: {
      displayName: 'DatasetContractVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    dryRunVerified: {
      displayName: 'DryRunVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionPlane: {
      displayName: 'ExecutionPlane';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyEdnSha256: {
      displayName: 'OntologyEdnSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiptId: {
      displayName: 'ReceiptId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewedProvidersOnly: {
      displayName: 'ReviewedProvidersOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sdkSha256: {
      displayName: 'SdkSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sdkTreeSha256: {
      displayName: 'SdkTreeSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedSha256: {
      displayName: 'SeedSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unrepresentableVerified: {
      displayName: 'UnrepresentableVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Record an auditable HiramekiGateReceipt attesting G1-G9 charter compliance, unrepresentable predicates, G9 dataset contract, and deterministic SHA-256 digests.
   */
  export interface Params {
    readonly allNineGatesPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly datasetContractVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionPlane: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyEdnSha256: ActionParam.PrimitiveType<'string'>;

    readonly receiptId: ActionParam.PrimitiveType<'string'>;

    readonly reviewedProvidersOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly sdkSha256: ActionParam.PrimitiveType<'string'>;

    readonly sdkTreeSha256: ActionParam.PrimitiveType<'string'>;

    readonly seedSha256: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly unrepresentableVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an auditable HiramekiGateReceipt attesting G1-G9 charter compliance, unrepresentable predicates, G9 dataset contract, and deterministic SHA-256 digests.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHiramekiGateReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHiramekiGateReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an auditable HiramekiGateReceipt attesting G1-G9 charter compliance, unrepresentable predicates, G9 dataset contract, and deterministic SHA-256 digests.
 * @param {ActionParam.PrimitiveType<"boolean">} allNineGatesPassed
 * @param {ActionParam.PrimitiveType<"boolean">} datasetContractVerified
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} executionPlane
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} ontologyEdnSha256
 * @param {ActionParam.PrimitiveType<"string">} receiptId
 * @param {ActionParam.PrimitiveType<"boolean">} reviewedProvidersOnly
 * @param {ActionParam.PrimitiveType<"string">} sdkSha256
 * @param {ActionParam.PrimitiveType<"string">} sdkTreeSha256
 * @param {ActionParam.PrimitiveType<"string">} seedSha256
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"boolean">} unrepresentableVerified
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface recordHiramekiGateReceipt extends ActionDefinition<recordHiramekiGateReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHiramekiGateReceipt';
    description: 'Record an auditable HiramekiGateReceipt attesting G1-G9 charter compliance, unrepresentable predicates, G9 dataset contract, and deterministic SHA-256 digests.';
    displayName: 'RecordHiramekiGateReceipt';
    modifiedEntities: {
      HiramekiGateReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHiramekiGateReceipt.ParamsDefinition;
    rid: 'ri.action.record-hirameki-gate-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-hirameki-gate-receipt';

    signatures: recordHiramekiGateReceipt.Signatures;
  };
  apiName: 'recordHiramekiGateReceipt';
  type: 'action';
  unsanitizedApiName: 'record-hirameki-gate-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHiramekiGateReceipt: recordHiramekiGateReceipt = {
  apiName: 'recordHiramekiGateReceipt',
  type: 'action',
  unsanitizedApiName: 'record-hirameki-gate-receipt',
  osdkMetadata: $osdkMetadata,
};
