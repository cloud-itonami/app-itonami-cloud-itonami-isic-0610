import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCrudeLift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    apiGravity: {
      displayName: 'ApiGravity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    barrelVolume: {
      displayName: 'BarrelVolume';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationFacilityId: {
      displayName: 'DestinationFacilityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    liftId: {
      displayName: 'LiftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    liftTimestamp: {
      displayName: 'LiftTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transportMode: {
      displayName: 'TransportMode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Logs a crude oil lifting event from a well with volume, API gravity, and transport details.
   */
  export interface Params {
    readonly apiGravity: ActionParam.PrimitiveType<'double'>;

    readonly barrelVolume: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly liftId: ActionParam.PrimitiveType<'string'>;

    readonly liftTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transportMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a crude oil lifting event from a well with volume, API gravity, and transport details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCrudeLift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCrudeLift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a crude oil lifting event from a well with volume, API gravity, and transport details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} apiGravity
 * @param {ActionParam.PrimitiveType<"double">} barrelVolume
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [destinationFacilityId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} liftId
 * @param {ActionParam.PrimitiveType<"timestamp">} [liftTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [transportMode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCrudeLift extends ActionDefinition<recordCrudeLift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCrudeLift';
    description: 'Logs a crude oil lifting event from a well with volume, API gravity, and transport details.';
    displayName: 'Record Crude Lift';
    modifiedEntities: {
      CrudeLift: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCrudeLift.ParamsDefinition;
    rid: 'ri.action.record-crude-lift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-crude-lift';

    signatures: recordCrudeLift.Signatures;
  };
  apiName: 'recordCrudeLift';
  type: 'action';
  unsanitizedApiName: 'record-crude-lift';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCrudeLift: recordCrudeLift = {
  apiName: 'recordCrudeLift',
  type: 'action',
  unsanitizedApiName: 'record-crude-lift',
  osdkMetadata: $osdkMetadata,
};
