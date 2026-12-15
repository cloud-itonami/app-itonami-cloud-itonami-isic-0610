export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0610" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-061-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.crudeextractionisic0610" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0610" as const;
export const ONTOLOGY_DISPLAY_NAME = "Crude Petroleum Extraction Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 0610 crude petroleum extraction covering well intake, per-jurisdiction well-safety regulatory assessment, crude lifting, and production settlement for a community operator." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crude-extraction-isic-0610-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WellIntake": "entityId",
  "WellSafetyAssessment": "entityId",
  "CrudeLift": "entityId",
  "ProductionSettlement": "entityId",
  "RegulatoryJurisdiction": "entityId",
  "OperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-well-intake": {
    "objectType": "WellIntake",
    "primaryKey": "entityId"
  },
  "perform-safety-assessment": {
    "objectType": "WellSafetyAssessment",
    "primaryKey": "entityId"
  },
  "record-crude-lift": {
    "objectType": "CrudeLift",
    "primaryKey": "entityId"
  },
  "settle-production": {
    "objectType": "ProductionSettlement",
    "primaryKey": "entityId"
  },
  "certify-operator": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
