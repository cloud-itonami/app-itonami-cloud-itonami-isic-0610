import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performSafetyAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annularPressurePsi: {
      displayName: 'AnnularPressurePsi';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    h2sConcentrationPpm: {
      displayName: 'H2sConcentrationPpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maaspValue: {
      displayName: 'MaaspValue';
      multiplicity: false;
      nullable: false;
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
    waterCutPercent: {
      displayName: 'WaterCutPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Executes a per-jurisdiction well-safety regulatory assessment including MAASP, annular pressure, water-cut, and H2S range checks.
   */
  export interface Params {
    readonly annularPressurePsi?: ActionParam.PrimitiveType<'double'> | null;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly h2sConcentrationPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly maaspValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waterCutPercent?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a per-jurisdiction well-safety regulatory assessment including MAASP, annular pressure, water-cut, and H2S range checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performSafetyAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performSafetyAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a per-jurisdiction well-safety regulatory assessment including MAASP, annular pressure, water-cut, and H2S range checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annularPressurePsi]
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [h2sConcentrationPpm]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"double">} maaspValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [waterCutPercent]
 */
export interface performSafetyAssessment extends ActionDefinition<performSafetyAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performSafetyAssessment';
    description: 'Executes a per-jurisdiction well-safety regulatory assessment including MAASP, annular pressure, water-cut, and H2S range checks.';
    displayName: 'Perform Well Safety Assessment';
    modifiedEntities: {
      WellSafetyAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: performSafetyAssessment.ParamsDefinition;
    rid: 'ri.action.perform-safety-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-safety-assessment';

    signatures: performSafetyAssessment.Signatures;
  };
  apiName: 'performSafetyAssessment';
  type: 'action';
  unsanitizedApiName: 'perform-safety-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const performSafetyAssessment: performSafetyAssessment = {
  apiName: 'performSafetyAssessment',
  type: 'action',
  unsanitizedApiName: 'perform-safety-assessment',
  osdkMetadata: $osdkMetadata,
};
