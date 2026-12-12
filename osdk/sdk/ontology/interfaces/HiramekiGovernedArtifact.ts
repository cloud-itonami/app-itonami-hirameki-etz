import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

import type {
  InterfaceDefinition as $InterfaceDefinition,
  InterfaceMetadata as $InterfaceMetadata,
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export type OsdkObjectLinks$HiramekiGovernedArtifact = {};

export namespace HiramekiGovernedArtifact {
  export type PropertyKeys = 'egressPermitted' | 'executionMode' | 'status' | 'validationDigest';

  export interface Props {
    /**
     *   display name: 'Egress Permitted',
     *
     *   description: Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   display name: 'Execution Mode',
     *
     *   description: Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   display name: 'Governance Status',
     *
     *   description: Fail-closed OSDK governance status.
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   display name: 'Validation Digest',
     *
     *   description: Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HiramekiGovernedArtifact, HiramekiGovernedArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HiramekiGovernedArtifact.Props = keyof HiramekiGovernedArtifact.Props,
  > = $Osdk.Instance<HiramekiGovernedArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HiramekiGovernedArtifact.Props = keyof HiramekiGovernedArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HiramekiGovernedArtifact extends $InterfaceDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'interface';
  apiName: 'HiramekiGovernedArtifact';
  __DefinitionMetadata?: {
    objectSet: HiramekiGovernedArtifact.ObjectSet;
    props: HiramekiGovernedArtifact.Props;
    linksType: OsdkObjectLinks$HiramekiGovernedArtifact;
    strictProps: HiramekiGovernedArtifact.StrictProps;
    apiName: 'HiramekiGovernedArtifact';
    description: 'Common interface for cloud-itonami/app-itonami-hirameki-etz (Hirameki 閃) objects governed under charter gates G1-G9 (ADR-2606212200), Green-Cross (ADR-2608130100), and Credential Cards (ADR-0093).';
    displayName: 'Hirameki Governed Artifact';
    implementedBy: [];
    implements: [];
    links: {};
    properties: {
      /**
       *   display name: 'Egress Permitted',
       *
       *   description: Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   display name: 'Execution Mode',
       *
       *   description: Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Governance Status',
       *
       *   description: Fail-closed OSDK governance status.
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Validation Digest',
       *
       *   description: Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.interface.HiramekiGovernedArtifact';
    type: 'interface';
  };
}

export const HiramekiGovernedArtifact = {
  type: 'interface',
  apiName: 'HiramekiGovernedArtifact',
  osdkMetadata: $osdkMetadata,
  internalDoNotUseMetadata: {
    rid: 'ri.interface.HiramekiGovernedArtifact',
  },
} satisfies HiramekiGovernedArtifact & { internalDoNotUseMetadata: { rid: string } } as HiramekiGovernedArtifact;
