import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReleaseMapSnapshot } from './ReleaseMapSnapshot.js';
import type { CpcSectionAggregate } from './CpcSectionAggregate.js';
import type { PublicPatentRecord } from './PublicPatentRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TechnologyField {
  export type PropertyKeys =
    | 'chokepointRisk'
    | 'cpcSection'
    | 'cpcSubclass'
    | 'designAround'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'equitySignal'
    | 'essentiality'
    | 'exclusivityLoad'
    | 'executionMode'
    | 'expiredShare'
    | 'expiringSoonShare'
    | 'fieldId'
    | 'ftoOpinion'
    | 'infringementVerdict'
    | 'name'
    | 'namedHhi'
    | 'note'
    | 'openLicenseShare'
    | 'patentsEst'
    | 'personInventorTargeted'
    | 'refYear'
    | 'releaseReadiness'
    | 'route'
    | 'snapshotId'
    | 'sourcing'
    | 'status'
    | 'topAssignee'
    | 'topAssigneeShare'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly cpcSectionAggregate: $SingleLinkAccessor<CpcSectionAggregate>;
    readonly publicPatents: PublicPatentRecord.ObjectSet;
    readonly releaseMapSnapshot: $SingleLinkAccessor<ReleaseMapSnapshot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChokepointRisk'
     */
    readonly chokepointRisk: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CpcSection'
     */
    readonly cpcSection: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CpcSubclass'
     */
    readonly cpcSubclass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesignAround'
     */
    readonly designAround: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EquitySignal'
     */
    readonly equitySignal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Essentiality'
     */
    readonly essentiality: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExclusivityLoad'
     */
    readonly exclusivityLoad: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiredShare'
     */
    readonly expiredShare: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiringSoonShare'
     */
    readonly expiringSoonShare: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FieldId'
     */
    readonly fieldId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FtoOpinion'
     */
    readonly ftoOpinion: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InfringementVerdict'
     */
    readonly infringementVerdict: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NamedHhi'
     */
    readonly namedHhi: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Note'
     */
    readonly note: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpenLicenseShare'
     */
    readonly openLicenseShare: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PatentsEst'
     */
    readonly patentsEst: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonInventorTargeted'
     */
    readonly personInventorTargeted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefYear'
     */
    readonly refYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseReadiness'
     */
    readonly releaseReadiness: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Route'
     */
    readonly route: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Sourcing'
     */
    readonly sourcing: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TopAssignee'
     */
    readonly topAssignee: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TopAssigneeShare'
     */
    readonly topAssigneeShare: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TechnologyField, TechnologyField.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TechnologyField.Props = keyof TechnologyField.Props,
  > = $Osdk.Instance<TechnologyField, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TechnologyField.Props = keyof TechnologyField.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TechnologyField extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TechnologyField';
  primaryKeyApiName: 'fieldId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TechnologyField.ObjectSet;
    props: TechnologyField.Props;
    linksType: TechnologyField.Links;
    strictProps: TechnologyField.StrictProps;
    requiredProps: 'fieldId';
    apiName: 'TechnologyField';
    description: 'CPC/IPC technology subclass concentration unit carrying org-level assignee exclusivity shares, named-HHI lower bound, release-readiness buffer, and release route (G1-G6).';
    displayName: 'Technology Field';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      HiramekiGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      HiramekiGovernedArtifact: {};
    };
    links: {
      cpcSectionAggregate: $ObjectMetadata.Link<CpcSectionAggregate, false>;
      publicPatents: $ObjectMetadata.Link<PublicPatentRecord, true>;
      releaseMapSnapshot: $ObjectMetadata.Link<ReleaseMapSnapshot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fieldId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChokepointRisk'
       */
      chokepointRisk: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CpcSection'
       */
      cpcSection: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CpcSubclass'
       */
      cpcSubclass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesignAround'
       */
      designAround: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquitySignal'
       */
      equitySignal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Essentiality'
       */
      essentiality: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExclusivityLoad'
       */
      exclusivityLoad: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiredShare'
       */
      expiredShare: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiringSoonShare'
       */
      expiringSoonShare: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FieldId'
       */
      fieldId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FtoOpinion'
       */
      ftoOpinion: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InfringementVerdict'
       */
      infringementVerdict: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NamedHhi'
       */
      namedHhi: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Note'
       */
      note: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpenLicenseShare'
       */
      openLicenseShare: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatentsEst'
       */
      patentsEst: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonInventorTargeted'
       */
      personInventorTargeted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefYear'
       */
      refYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseReadiness'
       */
      releaseReadiness: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Route'
       */
      route: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Sourcing'
       */
      sourcing: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TopAssignee'
       */
      topAssignee: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TopAssigneeShare'
       */
      topAssigneeShare: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.TechnologyField';
    status: 'ACTIVE';
    titleProperty: 'name';
    type: 'object';
    visibility: undefined;
  };
}

export const TechnologyField = {
  type: 'object',
  apiName: 'TechnologyField',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fieldId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TechnologyField',
  },
} satisfies TechnologyField & { internalDoNotUseMetadata: { rid: string } } as TechnologyField;
