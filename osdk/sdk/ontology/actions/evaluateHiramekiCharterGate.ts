import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateHiramekiCharterGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorGlyph: {
      displayName: 'ActorGlyph';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adrId: {
      displayName: 'AdrId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    appIdentifier: {
      displayName: 'AppIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    credentialCardsAdr: {
      displayName: 'CredentialCardsAdr';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    gateCode: {
      displayName: 'GateCode';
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
    gateName: {
      displayName: 'GateName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    greenCrossAdr: {
      displayName: 'GreenCrossAdr';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewedProvidersOnly: {
      displayName: 'ReviewedProvidersOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ruleSummary: {
      displayName: 'RuleSummary';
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
    unrepresentableEnforced: {
      displayName: 'UnrepresentableEnforced';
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
   * Evaluate and record a HiramekiCharterGate enforcing G1-G9 structural gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.
   */
  export interface Params {
    readonly actorGlyph: ActionParam.PrimitiveType<'string'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly adrId: ActionParam.PrimitiveType<'string'>;

    readonly appIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly credentialCardsAdr: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateCode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateName: ActionParam.PrimitiveType<'string'>;

    readonly greenCrossAdr: ActionParam.PrimitiveType<'string'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewedProvidersOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly ruleSummary: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly unrepresentableEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate and record a HiramekiCharterGate enforcing G1-G9 structural gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateHiramekiCharterGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateHiramekiCharterGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate and record a HiramekiCharterGate enforcing G1-G9 structural gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.
 * @param {ActionParam.PrimitiveType<"string">} actorGlyph
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} adrId
 * @param {ActionParam.PrimitiveType<"string">} appIdentifier
 * @param {ActionParam.PrimitiveType<"string">} credentialCardsAdr
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateCode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateName
 * @param {ActionParam.PrimitiveType<"string">} greenCrossAdr
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"boolean">} reviewedProvidersOnly
 * @param {ActionParam.PrimitiveType<"string">} ruleSummary
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"boolean">} unrepresentableEnforced
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface evaluateHiramekiCharterGate extends ActionDefinition<evaluateHiramekiCharterGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateHiramekiCharterGate';
    description: 'Evaluate and record a HiramekiCharterGate enforcing G1-G9 structural gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.';
    displayName: 'EvaluateHiramekiCharterGate';
    modifiedEntities: {
      HiramekiCharterGate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateHiramekiCharterGate.ParamsDefinition;
    rid: 'ri.action.evaluate-hirameki-charter-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-hirameki-charter-gate';

    signatures: evaluateHiramekiCharterGate.Signatures;
  };
  apiName: 'evaluateHiramekiCharterGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-hirameki-charter-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateHiramekiCharterGate: evaluateHiramekiCharterGate = {
  apiName: 'evaluateHiramekiCharterGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-hirameki-charter-gate',
  osdkMetadata: $osdkMetadata,
};
