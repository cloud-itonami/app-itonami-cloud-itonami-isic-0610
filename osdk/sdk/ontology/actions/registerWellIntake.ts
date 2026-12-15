import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWellIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    casingDiameterMm: {
      displayName: 'CasingDiameterMm';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drillingDepthMeters: {
      displayName: 'DrillingDepthMeters';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    fieldCode: {
      displayName: 'FieldCode';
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
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    wellId: {
      displayName: 'WellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new WellIntake record with geological and operational parameters for a newly drilled well.
   */
  export interface Params {
    readonly casingDiameterMm?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drillingDepthMeters?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wellId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new WellIntake record with geological and operational parameters for a newly drilled well.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWellIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWellIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new WellIntake record with geological and operational parameters for a newly drilled well.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [casingDiameterMm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [drillingDepthMeters]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fieldCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} [longitude]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wellId
 */
export interface registerWellIntake extends ActionDefinition<registerWellIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWellIntake';
    description: 'Creates a new WellIntake record with geological and operational parameters for a newly drilled well.';
    displayName: 'Register Well Intake';
    modifiedEntities: {
      WellIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWellIntake.ParamsDefinition;
    rid: 'ri.action.register-well-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-well-intake';

    signatures: registerWellIntake.Signatures;
  };
  apiName: 'registerWellIntake';
  type: 'action';
  unsanitizedApiName: 'register-well-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWellIntake: registerWellIntake = {
  apiName: 'registerWellIntake',
  type: 'action',
  unsanitizedApiName: 'register-well-intake',
  osdkMetadata: $osdkMetadata,
};
