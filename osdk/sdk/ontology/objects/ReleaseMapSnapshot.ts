import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TechnologyField } from './TechnologyField.js';
import type { DatasetArtifactContract } from './DatasetArtifactContract.js';
import type { HiramekiCharterGate } from './HiramekiCharterGate.js';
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

export namespace ReleaseMapSnapshot {
  export type PropertyKeys =
    | 'actorDomain'
    | 'actorGlyph'
    | 'actorId'
    | 'corpusWorldEst'
    | 'datasetCidv1'
    | 'datasetRevision'
    | 'datomCount'
    | 'datomsSha256'
    | 'designAround'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'equitySignal'
    | 'executionMode'
    | 'fieldCount'
    | 'ftoOpinion'
    | 'infringementVerdict'
    | 'manifestSha256'
    | 'nonMurakumoNarration'
    | 'ontologyEdnSha256'
    | 'patentCount'
    | 'patentImposesOn'
    | 'personInventorData'
    | 'refYear'
    | 'schemaEdnSha256'
    | 'sectionsCovered'
    | 'sectionsGap'
    | 'sectionsTarget'
    | 'seedSha256'
    | 'serverHeldKey'
    | 'snapshotId'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly charterGates: HiramekiCharterGate.ObjectSet;
    readonly datasetArtifacts: DatasetArtifactContract.ObjectSet;
    readonly technologyFields: TechnologyField.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorDomain'
     */
    readonly actorDomain: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ActorGlyph'
     */
    readonly actorGlyph: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CorpusWorldEst'
     */
    readonly corpusWorldEst: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatasetCidv1'
     */
    readonly datasetCidv1: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatasetRevision'
     */
    readonly datasetRevision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatomCount'
     */
    readonly datomCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatomsSha256'
     */
    readonly datomsSha256: $PropType['string'] | undefined;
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
     *   display name: 'ManifestSha256'
     */
    readonly manifestSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NonMurakumoNarration'
     */
    readonly nonMurakumoNarration: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyEdnSha256'
     */
    readonly ontologyEdnSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PatentCount'
     */
    readonly patentCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PatentImposesOn'
     */
    readonly patentImposesOn: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonInventorData'
     */
    readonly personInventorData: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefYear'
     */
    readonly refYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemaEdnSha256'
     */
    readonly schemaEdnSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectionsCovered'
     */
    readonly sectionsCovered: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectionsGap'
     */
    readonly sectionsGap: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectionsTarget'
     */
    readonly sectionsTarget: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeedSha256'
     */
    readonly seedSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServerHeldKey'
     */
    readonly serverHeldKey: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ReleaseMapSnapshot, ReleaseMapSnapshot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReleaseMapSnapshot.Props = keyof ReleaseMapSnapshot.Props,
  > = $Osdk.Instance<ReleaseMapSnapshot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReleaseMapSnapshot.Props = keyof ReleaseMapSnapshot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReleaseMapSnapshot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReleaseMapSnapshot';
  primaryKeyApiName: 'snapshotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReleaseMapSnapshot.ObjectSet;
    props: ReleaseMapSnapshot.Props;
    linksType: ReleaseMapSnapshot.Links;
    strictProps: ReleaseMapSnapshot.StrictProps;
    requiredProps: 'snapshotId';
    apiName: 'ReleaseMapSnapshot';
    description: 'Observation snapshot of the Hirameki 閃 public-patent release map (exclusivity->commons) over Kotoba EAVT seed, ontology, schema, and manifest artifacts.';
    displayName: 'Release Map Snapshot';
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
      charterGates: $ObjectMetadata.Link<HiramekiCharterGate, true>;
      datasetArtifacts: $ObjectMetadata.Link<DatasetArtifactContract, true>;
      technologyFields: $ObjectMetadata.Link<TechnologyField, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'snapshotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorDomain'
       */
      actorDomain: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActorGlyph'
       */
      actorGlyph: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorpusWorldEst'
       */
      corpusWorldEst: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatasetCidv1'
       */
      datasetCidv1: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatasetRevision'
       */
      datasetRevision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatomCount'
       */
      datomCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatomsSha256'
       */
      datomsSha256: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ManifestSha256'
       */
      manifestSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NonMurakumoNarration'
       */
      nonMurakumoNarration: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyEdnSha256'
       */
      ontologyEdnSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatentCount'
       */
      patentCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatentImposesOn'
       */
      patentImposesOn: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonInventorData'
       */
      personInventorData: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefYear'
       */
      refYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaEdnSha256'
       */
      schemaEdnSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionsCovered'
       */
      sectionsCovered: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionsGap'
       */
      sectionsGap: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionsTarget'
       */
      sectionsTarget: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeedSha256'
       */
      seedSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServerHeldKey'
       */
      serverHeldKey: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ReleaseMapSnapshot';
    status: 'ACTIVE';
    titleProperty: 'actorDomain';
    type: 'object';
    visibility: undefined;
  };
}

export const ReleaseMapSnapshot = {
  type: 'object',
  apiName: 'ReleaseMapSnapshot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'snapshotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReleaseMapSnapshot',
  },
} satisfies ReleaseMapSnapshot & { internalDoNotUseMetadata: { rid: string } } as ReleaseMapSnapshot;
