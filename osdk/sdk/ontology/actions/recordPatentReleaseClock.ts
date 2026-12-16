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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    openLicenseKind: {
      displayName: 'OpenLicenseKind';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    patentNumber: {
      displayName: 'PatentNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patentStatus: {
      displayName: 'PatentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseClockExpiry: {
      displayName: 'ReleaseClockExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    releaseClockStart: {
      displayName: 'ReleaseClockStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the release clock start and expiry timestamps on a patent record, triggering downstream release map recalculation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly openLicenseKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly patentNumber: ActionParam.PrimitiveType<'string'>;

    readonly patentStatus: ActionParam.PrimitiveType<'string'>;

    readonly releaseClockExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly releaseClockStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the release clock start and expiry timestamps on a patent record, triggering downstream release map recalculation.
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
 * Updates the release clock start and expiry timestamps on a patent record, triggering downstream release map recalculation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [openLicenseKind]
 * @param {ActionParam.PrimitiveType<"string">} patentNumber
 * @param {ActionParam.PrimitiveType<"string">} patentStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [releaseClockExpiry]
 * @param {ActionParam.PrimitiveType<"timestamp">} [releaseClockStart]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPatentReleaseClock extends ActionDefinition<recordPatentReleaseClock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPatentReleaseClock';
    description: 'Updates the release clock start and expiry timestamps on a patent record, triggering downstream release map recalculation.';
    displayName: 'Record Patent Release Clock';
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
