import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TechnologyField } from './TechnologyField.js';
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

export namespace PublicPatentRecord {
  export type PropertyKeys =
    | 'assignee'
    | 'designAround'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'essentiality'
    | 'executionMode'
    | 'fieldId'
    | 'filingYear'
    | 'grantYear'
    | 'jurisdiction'
    | 'note'
    | 'openLicense'
    | 'patentId'
    | 'patentImposesOn'
    | 'patentStatus'
    | 'personInventorData'
    | 'releaseStatus'
    | 'sourcing'
    | 'status'
    | 'termYears'
    | 'title'
    | 'validationDigest'
    | 'verifiedAt'
    | 'yearsToExpiry';

  export interface Links {
    readonly technologyField: $SingleLinkAccessor<TechnologyField>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Assignee'
     */
    readonly assignee: $PropType['string'] | undefined;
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
     *   display name: 'Essentiality'
     */
    readonly essentiality: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FieldId'
     */
    readonly fieldId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingYear'
     */
    readonly filingYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantYear'
     */
    readonly grantYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Jurisdiction'
     */
    readonly jurisdiction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Note'
     */
    readonly note: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpenLicense'
     */
    readonly openLicense: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PatentId'
     */
    readonly patentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PatentImposesOn'
     */
    readonly patentImposesOn: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PatentStatus'
     */
    readonly patentStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonInventorData'
     */
    readonly personInventorData: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseStatus'
     */
    readonly releaseStatus: $PropType['string'] | undefined;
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
     *   display name: 'TermYears'
     */
    readonly termYears: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YearsToExpiry'
     */
    readonly yearsToExpiry: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PublicPatentRecord, PublicPatentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicPatentRecord.Props = keyof PublicPatentRecord.Props,
  > = $Osdk.Instance<PublicPatentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicPatentRecord.Props = keyof PublicPatentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PublicPatentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PublicPatentRecord';
  primaryKeyApiName: 'patentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PublicPatentRecord.ObjectSet;
    props: PublicPatentRecord.Props;
    linksType: PublicPatentRecord.Links;
    strictProps: PublicPatentRecord.StrictProps;
    requiredProps: 'patentId';
    apiName: 'PublicPatentRecord';
    description: 'Exemplar public patent record (the gated OBJECT, never an imposing holder per G2) carrying disclosed office status and statutory release-clock readout (G3/G4/G6).';
    displayName: 'Public Patent Record';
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
      technologyField: $ObjectMetadata.Link<TechnologyField, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'patentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Assignee'
       */
      assignee: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Essentiality'
       */
      essentiality: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FieldId'
       */
      fieldId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingYear'
       */
      filingYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantYear'
       */
      grantYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Jurisdiction'
       */
      jurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Note'
       */
      note: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpenLicense'
       */
      openLicense: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatentId'
       */
      patentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatentImposesOn'
       */
      patentImposesOn: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatentStatus'
       */
      patentStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonInventorData'
       */
      personInventorData: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseStatus'
       */
      releaseStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'TermYears'
       */
      termYears: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YearsToExpiry'
       */
      yearsToExpiry: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.PublicPatentRecord';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const PublicPatentRecord = {
  type: 'object',
  apiName: 'PublicPatentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'patentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PublicPatentRecord',
  },
} satisfies PublicPatentRecord & { internalDoNotUseMetadata: { rid: string } } as PublicPatentRecord;
