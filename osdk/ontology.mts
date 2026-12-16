import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFactoryZone = defineObject({
  apiName: "FactoryZone",
  displayName: "Factory Zone",
  pluralDisplayName: "Factory Zones",
  description: "A physical zone or building within the Sarutahiko assembly plant, including MEP and site layout data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    zoneName: str(),
    buildingType: str(),
    grossFloorArea: dbl(),
    commissionedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionOrder = defineObject({
  apiName: "ConstructionOrder",
  displayName: "Construction Order",
  pluralDisplayName: "Construction Orders",
  description: "A 4D-BIM construction sequence order governing the phased build-out of factory zones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    phase: str(),
    plannedStartDate: ts(),
    plannedEndDate: ts(),
    actualStartDate: ts(),
    completionPercent: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionOrder = defineObject({
  apiName: "ProductionOrder",
  displayName: "Production Order",
  pluralDisplayName: "Production Orders",
  description: "An order to produce a specific quantity of Sarutahiko Class-8 cargo trucks on the assembly line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    truckModel: str(),
    quantity: int(),
    unitsCompleted: int(),
    initiatedAt: ts(),
    targetCompletionDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyRobot = defineObject({
  apiName: "AssemblyRobot",
  displayName: "Assembly Robot",
  pluralDisplayName: "Assembly Robots",
  description: "A robot in the factory roster, including the 積込ロボット (finished-truck loading robot) and other assembly units.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotCode: str(),
    robotType: str(),
    assignedStation: str(),
    operationalHours: dbl(),
    lastMaintenanceAt: ts(),
    isOperational: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineeringClash = defineObject({
  apiName: "EngineeringClash",
  displayName: "Engineering Clash",
  pluralDisplayName: "Engineering Clashs",
  description: "A recorded clash between construction elements or MEP systems detected during the 4D construction sequence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clashCode: str(),
    severity: str(),
    detectedAt: ts(),
    resolvedAt: ts(),
    affectedZoneCode: str(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionStation = defineObject({
  apiName: "ProductionStation",
  displayName: "Production Station",
  pluralDisplayName: "Production Stations",
  description: "A station along the Sarutahiko truck assembly production line with schedule and capacity data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    stationName: str(),
    cycleTimeSeconds: int(),
    capacityPerHour: int(),
    lastCalibratedAt: ts(),
    isCalibrated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkZoneContainsStation = defineLink({
  apiName: "zoneContainsStation",
  one: {
    object: objFactoryZone,
    metadata: {
      apiName: "stations",
      displayName: "stations",
      pluralDisplayName: "stations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionStation,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstructionOrderCoversZone = defineLink({
  apiName: "constructionOrderCoversZone",
  one: {
    object: objConstructionOrder,
    metadata: {
      apiName: "coveredZones",
      displayName: "coveredZones",
      pluralDisplayName: "coveredZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryZone,
    metadata: {
      apiName: "constructionOrder",
      displayName: "constructionOrder",
      pluralDisplayName: "constructionOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionOrderAssignedToStation = defineLink({
  apiName: "productionOrderAssignedToStation",
  one: {
    object: objProductionOrder,
    metadata: {
      apiName: "stations",
      displayName: "stations",
      pluralDisplayName: "stations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionStation,
    metadata: {
      apiName: "productionOrder",
      displayName: "productionOrder",
      pluralDisplayName: "productionOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotAssignedToStation = defineLink({
  apiName: "robotAssignedToStation",
  one: {
    object: objAssemblyRobot,
    metadata: {
      apiName: "stations",
      displayName: "stations",
      pluralDisplayName: "stations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionStation,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClashAffectsConstructionOrder = defineLink({
  apiName: "clashAffectsConstructionOrder",
  one: {
    object: objEngineeringClash,
    metadata: {
      apiName: "constructionOrders",
      displayName: "constructionOrders",
      pluralDisplayName: "constructionOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionOrder,
    metadata: {
      apiName: "clash",
      displayName: "clash",
      pluralDisplayName: "clash",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sarutahikoFactoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sarutahikoFactoryGovernedRecords",
      displayName: "sarutahikoFactoryGovernedRecords",
      pluralDisplayName: "sarutahikoFactoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryZone,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sarutahikoFactoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sarutahikoFactoryDomainItems",
      displayName: "sarutahikoFactoryDomainItems",
      pluralDisplayName: "sarutahikoFactoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryZone,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCommissionFactoryZone = defineCreateObjectAction({
  objectType: objFactoryZone,
  apiName: "commission-factory-zone",
  displayName: "Commission Factory Zone",
  description: "Marks a factory zone as commissioned and sets the commissionedAt timestamp, making it available for construction and production activities.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneCode: reqStr(),
    zoneName: reqStr(),
    buildingType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProductionOrder = defineCreateObjectAction({
  objectType: objProductionOrder,
  apiName: "initiate-production-order",
  displayName: "Initiate Production Order",
  description: "Creates or activates a production order for a specified quantity of Sarutahiko Class-8 cargo trucks, setting the initiatedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    truckModel: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAssemblyRobot = defineCreateObjectAction({
  objectType: objAssemblyRobot,
  apiName: "register-assembly-robot",
  displayName: "Register Assembly Robot",
  description: "Registers a new assembly robot into the factory roster, assigning it to a production station and marking it operational.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotCode: reqStr(),
    robotType: reqStr(),
    assignedStation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogEngineeringClash = defineCreateObjectAction({
  objectType: objEngineeringClash,
  apiName: "log-engineering-clash",
  displayName: "Log Engineering Clash",
  description: "Records a newly detected engineering clash between construction elements or MEP systems, linking it to the affected construction order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clashCode: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceConstructionPhase = defineCreateObjectAction({
  objectType: objConstructionOrder,
  apiName: "advance-construction-phase",
  displayName: "Advance Construction Phase",
  description: "Advances the construction order to the next phase, updating the phase field and recording the actual start timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    phase: reqStr(),
    plannedStartDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
