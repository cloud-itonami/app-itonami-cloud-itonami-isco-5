import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkforceMember } from './WorkforceMember.js';
import type { ServiceDeliveryCase } from './ServiceDeliveryCase.js';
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

export namespace ServiceOccupationProfile {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'iscoCode'
    | 'occupationTitle'
    | 'occupationTitleJa'
    | 'skillLevel'
    | 'updatedAt'
    | 'validationDigest'
    | 'wageBandMax'
    | 'wageBandMin';

  export interface Links {
    readonly occupation: $SingleLinkAccessor<ServiceDeliveryCase>;
    readonly primaryOccupation: $SingleLinkAccessor<WorkforceMember>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccupationTitle'
     */
    readonly occupationTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccupationTitleJa'
     */
    readonly occupationTitleJa: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SkillLevel'
     */
    readonly skillLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WageBandMax'
     */
    readonly wageBandMax: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WageBandMin'
     */
    readonly wageBandMin: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ServiceOccupationProfile, ServiceOccupationProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceOccupationProfile.Props = keyof ServiceOccupationProfile.Props,
  > = $Osdk.Instance<ServiceOccupationProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceOccupationProfile.Props = keyof ServiceOccupationProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ServiceOccupationProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ServiceOccupationProfile';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ServiceOccupationProfile.ObjectSet;
    props: ServiceOccupationProfile.Props;
    linksType: ServiceOccupationProfile.Links;
    strictProps: ServiceOccupationProfile.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ServiceOccupationProfile';
    description: 'A structured record describing a specific ISCO-08 occupation within major group 5, including skill requirements, wage band, and regulatory constraints.';
    displayName: 'Service Occupation Profile';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      occupation: $ObjectMetadata.Link<ServiceDeliveryCase, false>;
      primaryOccupation: $ObjectMetadata.Link<WorkforceMember, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccupationTitle'
       */
      occupationTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccupationTitleJa'
       */
      occupationTitleJa: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SkillLevel'
       */
      skillLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WageBandMax'
       */
      wageBandMax: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WageBandMin'
       */
      wageBandMin: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ServiceOccupationProfile';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ServiceOccupationProfile = {
  type: 'object',
  apiName: 'ServiceOccupationProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ServiceOccupationProfile',
  },
} satisfies ServiceOccupationProfile & { internalDoNotUseMetadata: { rid: string } } as ServiceOccupationProfile;
