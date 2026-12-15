export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sarutahiko-factory" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sarutahiko-factory-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sarutahikofactory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSarutahikoFactory" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sarutahiko Cargo Truck Assembly Plant" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Sarutahiko Class-8 cargo truck assembly plant, covering factory layout, 4D construction sequencing, robot roster, production-line scheduling, and engineering-clash management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sarutahiko-factory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FactoryZone": "entityId",
  "AssemblyRobot": "entityId",
  "ProductionOrder": "entityId",
  "ConstructionOrder": "entityId",
  "EngineeringClash": "entityId",
  "ProductionStation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-assembly-robot": {
    "objectType": "AssemblyRobot",
    "primaryKey": "entityId"
  },
  "initiate-production-order": {
    "objectType": "ProductionOrder",
    "primaryKey": "entityId"
  },
  "advance-construction-phase": {
    "objectType": "ConstructionOrder",
    "primaryKey": "entityId"
  },
  "log-engineering-clash": {
    "objectType": "EngineeringClash",
    "primaryKey": "entityId"
  },
  "commission-factory-zone": {
    "objectType": "FactoryZone",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
