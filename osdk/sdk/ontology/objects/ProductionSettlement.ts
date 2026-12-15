import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrudeLift } from './CrudeLift.js';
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

export namespace ProductionSettlement {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'grossRevenueUsd'
    | 'netOperatorRevenueUsd'
    | 'royaltyOwedUsd'
    | 'settlementId'
    | 'settlementPeriodEnd'
    | 'settlementPeriodStart'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crudeLift: $SingleLinkAccessor<CrudeLift>;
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
     *   display name: 'GrossRevenueUsd'
     */
    readonly grossRevenueUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetOperatorRevenueUsd'
     */
    readonly netOperatorRevenueUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoyaltyOwedUsd'
     */
    readonly royaltyOwedUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementId'
     */
    readonly settlementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementPeriodEnd'
     */
    readonly settlementPeriodEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementPeriodStart'
     */
    readonly settlementPeriodStart: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProductionSettlement, ProductionSettlement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionSettlement.Props = keyof ProductionSettlement.Props,
  > = $Osdk.Instance<ProductionSettlement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionSettlement.Props = keyof ProductionSettlement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionSettlement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionSettlement';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionSettlement.ObjectSet;
    props: ProductionSettlement.Props;
    linksType: ProductionSettlement.Links;
    strictProps: ProductionSettlement.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProductionSettlement';
    description: 'A financial settlement record for crude production, reconciling lifted volumes against revenue and royalty obligations.';
    displayName: 'Production Settlement';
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
      crudeLift: $ObjectMetadata.Link<CrudeLift, false>;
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
       *   display name: 'GrossRevenueUsd'
       */
      grossRevenueUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetOperatorRevenueUsd'
       */
      netOperatorRevenueUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoyaltyOwedUsd'
       */
      royaltyOwedUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementId'
       */
      settlementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementPeriodEnd'
       */
      settlementPeriodEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementPeriodStart'
       */
      settlementPeriodStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.ProductionSettlement';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionSettlement = {
  type: 'object',
  apiName: 'ProductionSettlement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionSettlement',
  },
} satisfies ProductionSettlement & { internalDoNotUseMetadata: { rid: string } } as ProductionSettlement;
