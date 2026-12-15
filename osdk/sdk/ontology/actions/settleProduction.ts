import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleProduction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    grossRevenueUsd: {
      displayName: 'GrossRevenueUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    netOperatorRevenueUsd: {
      displayName: 'NetOperatorRevenueUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    royaltyOwedUsd: {
      displayName: 'RoyaltyOwedUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settlementId: {
      displayName: 'SettlementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementPeriodEnd: {
      displayName: 'SettlementPeriodEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementPeriodStart: {
      displayName: 'SettlementPeriodStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Reconciles lifted crude volumes against revenue and royalty obligations for a defined settlement period.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossRevenueUsd: ActionParam.PrimitiveType<'double'>;

    readonly netOperatorRevenueUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly royaltyOwedUsd: ActionParam.PrimitiveType<'double'>;

    readonly settlementId: ActionParam.PrimitiveType<'string'>;

    readonly settlementPeriodEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementPeriodStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reconciles lifted crude volumes against revenue and royalty obligations for a defined settlement period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleProduction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleProduction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reconciles lifted crude volumes against revenue and royalty obligations for a defined settlement period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossRevenueUsd
 * @param {ActionParam.PrimitiveType<"double">} [netOperatorRevenueUsd]
 * @param {ActionParam.PrimitiveType<"double">} royaltyOwedUsd
 * @param {ActionParam.PrimitiveType<"string">} settlementId
 * @param {ActionParam.PrimitiveType<"timestamp">} [settlementPeriodEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [settlementPeriodStart]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleProduction extends ActionDefinition<settleProduction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleProduction';
    description: 'Reconciles lifted crude volumes against revenue and royalty obligations for a defined settlement period.';
    displayName: 'Settle Production';
    modifiedEntities: {
      ProductionSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleProduction.ParamsDefinition;
    rid: 'ri.action.settle-production';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-production';

    signatures: settleProduction.Signatures;
  };
  apiName: 'settleProduction';
  type: 'action';
  unsanitizedApiName: 'settle-production';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleProduction: settleProduction = {
  apiName: 'settleProduction',
  type: 'action',
  unsanitizedApiName: 'settle-production',
  osdkMetadata: $osdkMetadata,
};
