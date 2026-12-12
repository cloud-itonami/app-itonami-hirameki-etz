import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFieldObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chokepointRisk: {
      displayName: 'ChokepointRisk';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cpcSection: {
      displayName: 'CpcSection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cpcSubclass: {
      displayName: 'CpcSubclass';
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
    equitySignal: {
      displayName: 'EquitySignal';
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
    exclusivityLoad: {
      displayName: 'ExclusivityLoad';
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
    expiredShare: {
      displayName: 'ExpiredShare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    expiringSoonShare: {
      displayName: 'ExpiringSoonShare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    fieldId: {
      displayName: 'FieldId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ftoOpinion: {
      displayName: 'FtoOpinion';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    infringementVerdict: {
      displayName: 'InfringementVerdict';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    namedHhi: {
      displayName: 'NamedHhi';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    note: {
      displayName: 'Note';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    openLicenseShare: {
      displayName: 'OpenLicenseShare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    patentsEst: {
      displayName: 'PatentsEst';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    personInventorTargeted: {
      displayName: 'PersonInventorTargeted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    refYear: {
      displayName: 'RefYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    releaseReadiness: {
      displayName: 'ReleaseReadiness';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    route: {
      displayName: 'Route';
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
    topAssignee: {
      displayName: 'TopAssignee';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    topAssigneeShare: {
      displayName: 'TopAssigneeShare';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Record an observed CPC technology field concentration and release-readiness route while enforcing G1/G3/G4/G6 fail-closed charter gates.
   */
  export interface Params {
    readonly chokepointRisk: ActionParam.PrimitiveType<'string'>;

    readonly cpcSection: ActionParam.PrimitiveType<'string'>;

    readonly cpcSubclass: ActionParam.PrimitiveType<'string'>;

    readonly designAround: ActionParam.PrimitiveType<'boolean'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equitySignal: ActionParam.PrimitiveType<'boolean'>;

    readonly essentiality: ActionParam.PrimitiveType<'double'>;

    readonly exclusivityLoad: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiredShare: ActionParam.PrimitiveType<'double'>;

    readonly expiringSoonShare: ActionParam.PrimitiveType<'double'>;

    readonly fieldId: ActionParam.PrimitiveType<'string'>;

    readonly ftoOpinion: ActionParam.PrimitiveType<'boolean'>;

    readonly infringementVerdict: ActionParam.PrimitiveType<'boolean'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly namedHhi: ActionParam.PrimitiveType<'double'>;

    readonly note: ActionParam.PrimitiveType<'string'>;

    readonly openLicenseShare: ActionParam.PrimitiveType<'double'>;

    readonly patentsEst: ActionParam.PrimitiveType<'integer'>;

    readonly personInventorTargeted: ActionParam.PrimitiveType<'boolean'>;

    readonly refYear: ActionParam.PrimitiveType<'integer'>;

    readonly releaseReadiness: ActionParam.PrimitiveType<'double'>;

    readonly route: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly sourcing: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly topAssignee: ActionParam.PrimitiveType<'string'>;

    readonly topAssigneeShare: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an observed CPC technology field concentration and release-readiness route while enforcing G1/G3/G4/G6 fail-closed charter gates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFieldObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFieldObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an observed CPC technology field concentration and release-readiness route while enforcing G1/G3/G4/G6 fail-closed charter gates.
 * @param {ActionParam.PrimitiveType<"string">} chokepointRisk
 * @param {ActionParam.PrimitiveType<"string">} cpcSection
 * @param {ActionParam.PrimitiveType<"string">} cpcSubclass
 * @param {ActionParam.PrimitiveType<"boolean">} designAround
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} equitySignal
 * @param {ActionParam.PrimitiveType<"double">} essentiality
 * @param {ActionParam.PrimitiveType<"double">} exclusivityLoad
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} expiredShare
 * @param {ActionParam.PrimitiveType<"double">} expiringSoonShare
 * @param {ActionParam.PrimitiveType<"string">} fieldId
 * @param {ActionParam.PrimitiveType<"boolean">} ftoOpinion
 * @param {ActionParam.PrimitiveType<"boolean">} infringementVerdict
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"double">} namedHhi
 * @param {ActionParam.PrimitiveType<"string">} note
 * @param {ActionParam.PrimitiveType<"double">} openLicenseShare
 * @param {ActionParam.PrimitiveType<"integer">} patentsEst
 * @param {ActionParam.PrimitiveType<"boolean">} personInventorTargeted
 * @param {ActionParam.PrimitiveType<"integer">} refYear
 * @param {ActionParam.PrimitiveType<"double">} releaseReadiness
 * @param {ActionParam.PrimitiveType<"string">} route
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"string">} sourcing
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} topAssignee
 * @param {ActionParam.PrimitiveType<"integer">} topAssigneeShare
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface recordFieldObservation extends ActionDefinition<recordFieldObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFieldObservation';
    description: 'Record an observed CPC technology field concentration and release-readiness route while enforcing G1/G3/G4/G6 fail-closed charter gates.';
    displayName: 'RecordFieldObservation';
    modifiedEntities: {
      TechnologyField: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFieldObservation.ParamsDefinition;
    rid: 'ri.action.record-field-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-field-observation';

    signatures: recordFieldObservation.Signatures;
  };
  apiName: 'recordFieldObservation';
  type: 'action';
  unsanitizedApiName: 'record-field-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFieldObservation: recordFieldObservation = {
  apiName: 'recordFieldObservation',
  type: 'action',
  unsanitizedApiName: 'record-field-observation',
  osdkMetadata: $osdkMetadata,
};
