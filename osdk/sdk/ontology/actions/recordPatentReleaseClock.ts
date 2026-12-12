import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPatentReleaseClock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignee: {
      displayName: 'Assignee';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    designAround: {
      displayName: 'DesignAround';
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
    essentiality: {
      displayName: 'Essentiality';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fieldId: {
      displayName: 'FieldId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingYear: {
      displayName: 'FilingYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    grantYear: {
      displayName: 'GrantYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    note: {
      displayName: 'Note';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    openLicense: {
      displayName: 'OpenLicense';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patentId: {
      displayName: 'PatentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patentImposesOn: {
      displayName: 'PatentImposesOn';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    patentStatus: {
      displayName: 'PatentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    personInventorData: {
      displayName: 'PersonInventorData';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    releaseStatus: {
      displayName: 'ReleaseStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcing: {
      displayName: 'Sourcing';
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
    termYears: {
      displayName: 'TermYears';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    yearsToExpiry: {
      displayName: 'YearsToExpiry';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Record an exemplar public patent release-clock observation (the gated object, never an imposing holder per G2; no design-around per G4; no person inventor per G6).
   */
  export interface Params {
    readonly assignee: ActionParam.PrimitiveType<'string'>;

    readonly designAround: ActionParam.PrimitiveType<'boolean'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly essentiality: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldId: ActionParam.PrimitiveType<'string'>;

    readonly filingYear: ActionParam.PrimitiveType<'integer'>;

    readonly grantYear: ActionParam.PrimitiveType<'integer'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly note: ActionParam.PrimitiveType<'string'>;

    readonly openLicense: ActionParam.PrimitiveType<'string'>;

    readonly patentId: ActionParam.PrimitiveType<'string'>;

    readonly patentImposesOn: ActionParam.PrimitiveType<'boolean'>;

    readonly patentStatus: ActionParam.PrimitiveType<'string'>;

    readonly personInventorData: ActionParam.PrimitiveType<'boolean'>;

    readonly releaseStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourcing: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly termYears: ActionParam.PrimitiveType<'integer'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly yearsToExpiry: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an exemplar public patent release-clock observation (the gated object, never an imposing holder per G2; no design-around per G4; no person inventor per G6).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPatentReleaseClock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPatentReleaseClock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an exemplar public patent release-clock observation (the gated object, never an imposing holder per G2; no design-around per G4; no person inventor per G6).
 * @param {ActionParam.PrimitiveType<"string">} assignee
 * @param {ActionParam.PrimitiveType<"boolean">} designAround
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} essentiality
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fieldId
 * @param {ActionParam.PrimitiveType<"integer">} filingYear
 * @param {ActionParam.PrimitiveType<"integer">} grantYear
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"string">} note
 * @param {ActionParam.PrimitiveType<"string">} openLicense
 * @param {ActionParam.PrimitiveType<"string">} patentId
 * @param {ActionParam.PrimitiveType<"boolean">} patentImposesOn
 * @param {ActionParam.PrimitiveType<"string">} patentStatus
 * @param {ActionParam.PrimitiveType<"boolean">} personInventorData
 * @param {ActionParam.PrimitiveType<"string">} releaseStatus
 * @param {ActionParam.PrimitiveType<"string">} sourcing
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"integer">} termYears
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 * @param {ActionParam.PrimitiveType<"integer">} yearsToExpiry
 */
export interface recordPatentReleaseClock extends ActionDefinition<recordPatentReleaseClock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPatentReleaseClock';
    description: 'Record an exemplar public patent release-clock observation (the gated object, never an imposing holder per G2; no design-around per G4; no person inventor per G6).';
    displayName: 'RecordPatentReleaseClock';
    modifiedEntities: {
      PublicPatentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPatentReleaseClock.ParamsDefinition;
    rid: 'ri.action.record-patent-release-clock';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-patent-release-clock';

    signatures: recordPatentReleaseClock.Signatures;
  };
  apiName: 'recordPatentReleaseClock';
  type: 'action';
  unsanitizedApiName: 'record-patent-release-clock';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPatentReleaseClock: recordPatentReleaseClock = {
  apiName: 'recordPatentReleaseClock',
  type: 'action',
  unsanitizedApiName: 'record-patent-release-clock',
  osdkMetadata: $osdkMetadata,
};
