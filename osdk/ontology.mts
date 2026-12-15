import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0610 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWellIntake = defineObject({
  apiName: "WellIntake",
  displayName: "Well Intake Record",
  pluralDisplayName: "Well Intake Records",
  description: "A registered well intake entry for a crude petroleum extraction site, capturing geological and operational parameters at the point of well construction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wellId: str(),
    fieldCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    drillingDepthMeters: int(),
    casingDiameterMm: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellSafetyAssessment = defineObject({
  apiName: "WellSafetyAssessment",
  displayName: "Well Safety Assessment",
  pluralDisplayName: "Well Safety Assessments",
  description: "A per-jurisdiction regulatory assessment of well-construction, well-control, and sour-service compliance for a given well.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    jurisdictionCode: str(),
    maaspValue: dbl(),
    annularPressurePsi: dbl(),
    waterCutPercent: dbl(),
    h2sConcentrationPpm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrudeLift = defineObject({
  apiName: "CrudeLift",
  displayName: "Crude Lift Event",
  pluralDisplayName: "Crude Lift Events",
  description: "A recorded crude oil lifting operation from a well, capturing volume, timing, and transport parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    liftId: str(),
    barrelVolume: dbl(),
    apiGravity: dbl(),
    liftTimestamp: ts(),
    transportMode: str(),
    destinationFacilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionSettlement = defineObject({
  apiName: "ProductionSettlement",
  displayName: "Production Settlement",
  pluralDisplayName: "Production Settlements",
  description: "A financial settlement record for crude production, reconciling lifted volumes against revenue and royalty obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementId: str(),
    grossRevenueUsd: dbl(),
    royaltyOwedUsd: dbl(),
    netOperatorRevenueUsd: dbl(),
    settlementPeriodStart: ts(),
    settlementPeriodEnd: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryJurisdiction = defineObject({
  apiName: "RegulatoryJurisdiction",
  displayName: "Regulatory Jurisdiction",
  pluralDisplayName: "Regulatory Jurisdictions",
  description: "A governing regulatory body or jurisdiction under which well-safety and production rules are enforced.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    countryCode: str(),
    regulatoryFrameworkVersion: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Community Operator Profile",
  pluralDisplayName: "Community Operator Profiles",
  description: "A profile record for a community operator who manages crude extraction activities under this blueprint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    operatorName: str(),
    licenseNumber: str(),
    activeWellsCount: int(),
    registrationTimestamp: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWellHasSafetyAssessment = defineLink({
  apiName: "wellHasSafetyAssessment",
  one: {
    object: objWellIntake,
    metadata: {
      apiName: "safetyAssessments",
      displayName: "safetyAssessments",
      pluralDisplayName: "safetyAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellSafetyAssessment,
    metadata: {
      apiName: "wellIntake",
      displayName: "wellIntake",
      pluralDisplayName: "wellIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWellProducedCrudeLift = defineLink({
  apiName: "wellProducedCrudeLift",
  one: {
    object: objWellIntake,
    metadata: {
      apiName: "crudeLifts",
      displayName: "crudeLifts",
      pluralDisplayName: "crudeLifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrudeLift,
    metadata: {
      apiName: "wellIntake",
      displayName: "wellIntake",
      pluralDisplayName: "wellIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrudeLiftSettledInProduction = defineLink({
  apiName: "crudeLiftSettledInProduction",
  one: {
    object: objCrudeLift,
    metadata: {
      apiName: "productionSettlements",
      displayName: "productionSettlements",
      pluralDisplayName: "productionSettlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionSettlement,
    metadata: {
      apiName: "crudeLift",
      displayName: "crudeLift",
      pluralDisplayName: "crudeLift",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionGovernsAssessment = defineLink({
  apiName: "jurisdictionGovernsAssessment",
  one: {
    object: objRegulatoryJurisdiction,
    metadata: {
      apiName: "safetyAssessments",
      displayName: "safetyAssessments",
      pluralDisplayName: "safetyAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellSafetyAssessment,
    metadata: {
      apiName: "regulatoryJurisdiction",
      displayName: "regulatoryJurisdiction",
      pluralDisplayName: "regulatoryJurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesWell = defineLink({
  apiName: "operatorManagesWell",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "wells",
      displayName: "wells",
      pluralDisplayName: "wells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellIntake,
    metadata: {
      apiName: "operatorProfile",
      displayName: "operatorProfile",
      pluralDisplayName: "operatorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterWellIntake = defineCreateObjectAction({
  objectType: objWellIntake,
  apiName: "register-well-intake",
  displayName: "Register Well Intake",
  description: "Creates a new WellIntake record with geological and operational parameters for a newly drilled well.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wellId: reqStr(),
    fieldCode: reqStr(),
    latitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformSafetyAssessment = defineCreateObjectAction({
  objectType: objWellSafetyAssessment,
  apiName: "perform-safety-assessment",
  displayName: "Perform Well Safety Assessment",
  description: "Executes a per-jurisdiction well-safety regulatory assessment including MAASP, annular pressure, water-cut, and H2S range checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    maaspValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCrudeLift = defineCreateObjectAction({
  objectType: objCrudeLift,
  apiName: "record-crude-lift",
  displayName: "Record Crude Lift",
  description: "Logs a crude oil lifting event from a well with volume, API gravity, and transport details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    liftId: reqStr(),
    barrelVolume: reqDbl(),
    apiGravity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleProduction = defineCreateObjectAction({
  objectType: objProductionSettlement,
  apiName: "settle-production",
  displayName: "Settle Production",
  description: "Reconciles lifted crude volumes against revenue and royalty obligations for a defined settlement period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementId: reqStr(),
    grossRevenueUsd: reqDbl(),
    royaltyOwedUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyOperator = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "certify-operator",
  displayName: "Certify Operator",
  description: "Updates an OperatorProfile to reflect current safety certification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
