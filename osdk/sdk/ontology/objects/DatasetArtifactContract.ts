import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReleaseMapSnapshot } from './ReleaseMapSnapshot.js';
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

export namespace DatasetArtifactContract {
  export type PropertyKeys =
    | 'artifactId'
    | 'bytes'
    | 'cidv1'
    | 'contentAddressed'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'fileName'
    | 'repository'
    | 'revision'
    | 'snapshotId'
    | 'status'
    | 'substrate'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly releaseMapSnapshot: $SingleLinkAccessor<ReleaseMapSnapshot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Bytes'
     */
    readonly bytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Cidv1'
     */
    readonly cidv1: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentAddressed'
     */
    readonly contentAddressed: $PropType['string'] | undefined;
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
     *   display name: 'FileName'
     */
    readonly fileName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Repository'
     */
    readonly repository: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Revision'
     */
    readonly revision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Substrate'
     */
    readonly substrate: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DatasetArtifactContract, DatasetArtifactContract.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DatasetArtifactContract.Props = keyof DatasetArtifactContract.Props,
  > = $Osdk.Instance<DatasetArtifactContract, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DatasetArtifactContract.Props = keyof DatasetArtifactContract.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DatasetArtifactContract extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DatasetArtifactContract';
  primaryKeyApiName: 'artifactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DatasetArtifactContract.ObjectSet;
    props: DatasetArtifactContract.Props;
    linksType: DatasetArtifactContract.Links;
    strictProps: DatasetArtifactContract.StrictProps;
    requiredProps: 'artifactId';
    apiName: 'DatasetArtifactContract';
    description: 'Pinned com-itonami-hirameki-patents repository artifact contract carrying revision and CIDv1 raw/sha2-256 content-addressing metadata (G9).';
    displayName: 'Dataset Artifact Contract';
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
      releaseMapSnapshot: $ObjectMetadata.Link<ReleaseMapSnapshot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'artifactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Bytes'
       */
      bytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Cidv1'
       */
      cidv1: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentAddressed'
       */
      contentAddressed: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FileName'
       */
      fileName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Repository'
       */
      repository: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Revision'
       */
      revision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Substrate'
       */
      substrate: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DatasetArtifactContract';
    status: 'ACTIVE';
    titleProperty: 'fileName';
    type: 'object';
    visibility: undefined;
  };
}

export const DatasetArtifactContract = {
  type: 'object',
  apiName: 'DatasetArtifactContract',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'artifactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DatasetArtifactContract',
  },
} satisfies DatasetArtifactContract & { internalDoNotUseMetadata: { rid: string } } as DatasetArtifactContract;
