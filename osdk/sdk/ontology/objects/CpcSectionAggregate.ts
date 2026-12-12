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

export namespace CpcSectionAggregate {
  export type PropertyKeys =
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'fieldCount'
    | 'isCovered'
    | 'meanExclusivityLoad'
    | 'refYear'
    | 'releaseRoutedCount'
    | 'sectionId'
    | 'sectionName'
    | 'snapshotId'
    | 'sourcing'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly technologyFields: TechnologyField.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FieldCount'
     */
    readonly fieldCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCovered'
     */
    readonly isCovered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeanExclusivityLoad'
     */
    readonly meanExclusivityLoad: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefYear'
     */
    readonly refYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseRoutedCount'
     */
    readonly releaseRoutedCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectionId'
     */
    readonly sectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SectionName'
     */
    readonly sectionName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CpcSectionAggregate, CpcSectionAggregate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CpcSectionAggregate.Props = keyof CpcSectionAggregate.Props,
  > = $Osdk.Instance<CpcSectionAggregate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CpcSectionAggregate.Props = keyof CpcSectionAggregate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CpcSectionAggregate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CpcSectionAggregate';
  primaryKeyApiName: 'sectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CpcSectionAggregate.ObjectSet;
    props: CpcSectionAggregate.Props;
    linksType: CpcSectionAggregate.Links;
    strictProps: CpcSectionAggregate.StrictProps;
    requiredProps: 'sectionId';
    apiName: 'CpcSectionAggregate';
    description: 'Derived aggregate over a CPC section (A..H, Y) recording field count, mean exclusivity load, and release-routed field count.';
    displayName: 'CPC Section Aggregate';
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
      technologyFields: $ObjectMetadata.Link<TechnologyField, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sectionId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FieldCount'
       */
      fieldCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCovered'
       */
      isCovered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeanExclusivityLoad'
       */
      meanExclusivityLoad: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefYear'
       */
      refYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseRoutedCount'
       */
      releaseRoutedCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionId'
       */
      sectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionName'
       */
      sectionName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CpcSectionAggregate';
    status: 'ACTIVE';
    titleProperty: 'sectionName';
    type: 'object';
    visibility: undefined;
  };
}

export const CpcSectionAggregate = {
  type: 'object',
  apiName: 'CpcSectionAggregate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CpcSectionAggregate',
  },
} satisfies CpcSectionAggregate & { internalDoNotUseMetadata: { rid: string } } as CpcSectionAggregate;
