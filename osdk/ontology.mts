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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5 under ADR-2608130100 and ADR-0093.",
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

export const objServiceOccupationProfile = defineObject({
  apiName: "ServiceOccupationProfile",
  displayName: "Service Occupation Profile",
  pluralDisplayName: "Service Occupation Profiles",
  description: "A structured record describing a specific ISCO-08 occupation within major group 5, including skill requirements, wage band, and regulatory constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    occupationTitle: str(),
    occupationTitleJa: str(),
    skillLevel: int(),
    wageBandMin: dbl(),
    wageBandMax: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceEngagement = defineObject({
  apiName: "ServiceEngagement",
  displayName: "Service Engagement",
  pluralDisplayName: "Service Engagements",
  description: "A record of a service delivery engagement linking a worker to a customer-facing service event, tracking status, duration, and compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementId: str(),
    serviceType: str(),
    status: str(),
    startedAt: ts(),
    endedAt: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesTransaction = defineObject({
  apiName: "SalesTransaction",
  displayName: "Sales Transaction",
  pluralDisplayName: "Sales Transactions",
  description: "A record of a point-of-sale or order transaction within a services/sales context, including item details, payment method, and reconciliation state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionId: str(),
    itemDescription: str(),
    quantity: int(),
    unitPrice: dbl(),
    totalAmount: dbl(),
    paymentMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkforceMember = defineObject({
  apiName: "WorkforceMember",
  displayName: "Workforce Member",
  pluralDisplayName: "Workforce Members",
  description: "An individual worker record within the services/sales fleet, tracking identity, qualifications, and deployment status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerId: str(),
    displayName: str(),
    primaryOccupationCode: str(),
    certifications: str(),
    activeStatus: bool(),
    hiredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuditEntry = defineObject({
  apiName: "GovernanceAuditEntry",
  displayName: "Governance Audit Entry",
  pluralDisplayName: "Governance Audit Entrys",
  description: "An immutable audit ledger entry recording a governance decision, policy change, or compliance event within the ISCO-5 domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditId: str(),
    actionType: str(),
    actorId: str(),
    decisionRationale: str(),
    policyVersion: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceDeliveryCase = defineObject({
  apiName: "ServiceDeliveryCase",
  displayName: "Service Delivery Case",
  pluralDisplayName: "Service Delivery Cases",
  description: "A high-level case or scenario record (e.g. stock-to-shelf-setup, shop-goods-delivery) used to orchestrate and track end-to-end service delivery workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseId: str(),
    caseName: str(),
    workflowDefinition: str(),
    dmnDecisionTable: str(),
    roboticsEnabled: bool(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOccupationalAssignment = defineLink({
  apiName: "occupationalAssignment",
  one: {
    object: objWorkforceMember,
    metadata: {
      apiName: "assignedWorkers",
      displayName: "assignedWorkers",
      pluralDisplayName: "assignedWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceOccupationProfile,
    metadata: {
      apiName: "primaryOccupation",
      displayName: "primaryOccupation",
      pluralDisplayName: "primaryOccupation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementWorker = defineLink({
  apiName: "engagementWorker",
  one: {
    object: objServiceEngagement,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkforceMember,
    metadata: {
      apiName: "worker",
      displayName: "worker",
      pluralDisplayName: "worker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransactionEngagement = defineLink({
  apiName: "transactionEngagement",
  one: {
    object: objSalesTransaction,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceEngagement,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditGovernance = defineLink({
  apiName: "auditGovernance",
  one: {
    object: objGovernanceAuditEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceDeliveryCase,
    metadata: {
      apiName: "governedCase",
      displayName: "governedCase",
      pluralDisplayName: "governedCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseOccupation = defineLink({
  apiName: "caseOccupation",
  one: {
    object: objServiceDeliveryCase,
    metadata: {
      apiName: "cases",
      displayName: "cases",
      pluralDisplayName: "cases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceOccupationProfile,
    metadata: {
      apiName: "occupation",
      displayName: "occupation",
      pluralDisplayName: "occupation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterServiceOccupation = defineCreateObjectAction({
  objectType: objServiceOccupationProfile,
  apiName: "register-service-occupation",
  displayName: "Register Service Occupation",
  description: "Create or update a new ISCO-08 occupation profile within major group 5, validating the code against the official ILO taxonomy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    occupationTitle: reqStr(),
    occupationTitleJa: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenServiceEngagement = defineCreateObjectAction({
  objectType: objServiceEngagement,
  apiName: "open-service-engagement",
  displayName: "Open Service Engagement",
  description: "Initiate a new service engagement, assigning a worker and linking it to the relevant delivery case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementId: reqStr(),
    serviceType: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileSalesTransaction = defineCreateObjectAction({
  objectType: objSalesTransaction,
  apiName: "reconcile-sales-transaction",
  displayName: "Reconcile Sales Transaction",
  description: "Mark a sales transaction as reconciled against the audit ledger, triggering compliance verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceEntry = defineCreateObjectAction({
  objectType: objGovernanceAuditEntry,
  apiName: "approve-governance-entry",
  displayName: "Approve Governance Entry",
  description: "Approve a pending governance audit entry, making it immutable and appending it to the append-only ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateDeliveryCase = defineCreateObjectAction({
  objectType: objServiceDeliveryCase,
  apiName: "activate-delivery-case",
  displayName: "Activate Delivery Case",
  description: "Transition a draft delivery case to active status, enabling BPMN workflow execution and DMN decision routing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseId: reqStr(),
    caseName: reqStr(),
    workflowDefinition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollWorkforceMember = defineCreateObjectAction({
  objectType: objWorkforceMember,
  apiName: "enroll-workforce-member",
  displayName: "Enroll Workforce Member",
  description: "Enroll a new worker into the fleet with identity verification, qualification checks, and initial occupation assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerId: reqStr(),
    displayName: reqStr(),
    primaryOccupationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
