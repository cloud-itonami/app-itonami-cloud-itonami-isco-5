export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-5-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco5servicessales" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO Major 5 — Services and Sales Workers" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 major group 5 (Services and Sales Workers) covering occupational profiles, service engagements, sales transactions, and workforce governance within the cloud-itonami fleet." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco5-services-sales-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceOccupationProfile": "entityId",
  "ServiceEngagement": "entityId",
  "SalesTransaction": "entityId",
  "WorkforceMember": "entityId",
  "GovernanceAuditEntry": "entityId",
  "ServiceDeliveryCase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-service-occupation": {
    "objectType": "ServiceOccupationProfile",
    "primaryKey": "entityId"
  },
  "open-service-engagement": {
    "objectType": "ServiceEngagement",
    "primaryKey": "entityId"
  },
  "reconcile-sales-transaction": {
    "objectType": "SalesTransaction",
    "primaryKey": "entityId"
  },
  "approve-governance-entry": {
    "objectType": "GovernanceAuditEntry",
    "primaryKey": "entityId"
  },
  "activate-delivery-case": {
    "objectType": "ServiceDeliveryCase",
    "primaryKey": "entityId"
  },
  "enroll-workforce-member": {
    "objectType": "WorkforceMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
