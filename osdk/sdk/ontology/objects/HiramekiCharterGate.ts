import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReleaseMapSnapshot } from './ReleaseMapSnapshot.js';
import type { HiramekiGateReceipt } from './HiramekiGateReceipt.js';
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

export namespace HiramekiCharterGate {
  export type PropertyKeys =
    | 'actorGlyph'
    | 'actorId'
    | 'adrId'
    | 'appIdentifier'
    | 'credentialCardsAdr'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateCode'
    | 'gateId'
    | 'gateName'
    | 'greenCrossAdr'
    | 'passed'
    | 'reviewedProvidersOnly'
    | 'ruleSummary'
    | 'snapshotId'
    | 'status'
    | 'unrepresentableEnforced'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly gateReceipts: HiramekiGateReceipt.ObjectSet;
    readonly releaseMapSnapshot: $SingleLinkAccessor<ReleaseMapSnapshot>;
  }

  export interface Props {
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
     *   display name: 'AdrId'
     */
    readonly adrId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AppIdentifier'
     */
    readonly appIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialCardsAdr'
     */
    readonly credentialCardsAdr: $PropType['string'] | undefined;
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
     *   display name: 'GateCode'
     */
    readonly gateCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GateName'
     */
    readonly gateName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GreenCrossAdr'
     */
    readonly greenCrossAdr: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Passed'
     */
    readonly passed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewedProvidersOnly'
     */
    readonly reviewedProvidersOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleSummary'
     */
    readonly ruleSummary: $PropType['string'] | undefined;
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
     *   display name: 'UnrepresentableEnforced'
     */
    readonly unrepresentableEnforced: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HiramekiCharterGate, HiramekiCharterGate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HiramekiCharterGate.Props = keyof HiramekiCharterGate.Props,
  > = $Osdk.Instance<HiramekiCharterGate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HiramekiCharterGate.Props = keyof HiramekiCharterGate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HiramekiCharterGate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HiramekiCharterGate';
  primaryKeyApiName: 'gateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HiramekiCharterGate.ObjectSet;
    props: HiramekiCharterGate.Props;
    linksType: HiramekiCharterGate.Links;
    strictProps: HiramekiCharterGate.StrictProps;
    requiredProps: 'gateId';
    apiName: 'HiramekiCharterGate';
    description: 'Structural charter gate evaluation (G1-G9 from manifest.edn / ADR-2606212200) enforcing unrepresentable predicates, Green-Cross (ADR-2608130100), and Credential Cards (ADR-0093).';
    displayName: 'Hirameki Charter Gate';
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
      gateReceipts: $ObjectMetadata.Link<HiramekiGateReceipt, true>;
      releaseMapSnapshot: $ObjectMetadata.Link<ReleaseMapSnapshot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gateId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'AdrId'
       */
      adrId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AppIdentifier'
       */
      appIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialCardsAdr'
       */
      credentialCardsAdr: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GateCode'
       */
      gateCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateName'
       */
      gateName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GreenCrossAdr'
       */
      greenCrossAdr: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Passed'
       */
      passed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewedProvidersOnly'
       */
      reviewedProvidersOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleSummary'
       */
      ruleSummary: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'UnrepresentableEnforced'
       */
      unrepresentableEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.HiramekiCharterGate';
    status: 'ACTIVE';
    titleProperty: 'gateCode';
    type: 'object';
    visibility: undefined;
  };
}

export const HiramekiCharterGate = {
  type: 'object',
  apiName: 'HiramekiCharterGate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HiramekiCharterGate',
  },
} satisfies HiramekiCharterGate & { internalDoNotUseMetadata: { rid: string } } as HiramekiCharterGate;
