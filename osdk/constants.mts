export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7549" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-754-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.crafttradesworkshopscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7549" as const;
export const ONTOLOGY_DISPLAY_NAME = "Craft Trades Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7549 craft workshop scheduling, crew management, supply coordination, and governor-gated actor governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/craft-trades-workshop-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrew": "entityId",
  "CraftTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorPolicy": "entityId",
  "SafetyHazardReport": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-craft-task": {
    "objectType": "CraftTask",
    "primaryKey": "entityId"
  },
  "dispatch-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "approve-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "file-safety-hazard": {
    "objectType": "SafetyHazardReport",
    "primaryKey": "entityId"
  },
  "commit-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
