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
  description: "Common governed interface for cloud-itonami/app-itonami-sarutahiko-factory under ADR-2608130100 and ADR-0093.",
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

export const objFactoryZone = defineObject({
  apiName: "FactoryZone",
  displayName: "Factory Zone",
  pluralDisplayName: "Factory Zones",
  description: "A physical zone within the Sarutahiko assembly plant, such as the chassis bay, cab shop, or paint line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    zoneName: str(),
    floorAreaSqM: dbl(),
    ceilingHeightM: dbl(),
    isActive: bool(),
    commissionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyRobot = defineObject({
  apiName: "AssemblyRobot",
  displayName: "Assembly Robot",
  pluralDisplayName: "Assembly Robots",
  description: "A robot in the Sarutahiko plant roster, including the 積込ロボット (loading robot) and other assembly units.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotCode: str(),
    robotName: str(),
    robotType: str(),
    payloadCapacityKg: dbl(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionOrder = defineObject({
  apiName: "ProductionOrder",
  displayName: "Production Order",
  pluralDisplayName: "Production Orders",
  description: "A production order for a Sarutahiko Class-8 cargo truck, tracking the build from chassis to finished vehicle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    truckVin: str(),
    chassisSpec: str(),
    cabConfiguration: str(),
    priorityLevel: int(),
    targetCompletionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionOrder = defineObject({
  apiName: "ConstructionOrder",
  displayName: "Construction Order",
  pluralDisplayName: "Construction Orders",
  description: "A 4D construction-sequence step in the plant build-out, following the giemon-factory playback pattern.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequenceIndex: int(),
    phaseName: str(),
    plannedStartDate: ts(),
    plannedEndDate: ts(),
    actualStartDate: ts(),
    isPhaseComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineeringClash = defineObject({
  apiName: "EngineeringClash",
  displayName: "Engineering Clash",
  pluralDisplayName: "Engineering Clashs",
  description: "An engineering clash record identifying spatial conflicts between building elements, MEP systems, or structural components.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clashId: str(),
    clashType: str(),
    severity: int(),
    elementAref: str(),
    elementBref: str(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionStation = defineObject({
  apiName: "ProductionStation",
  displayName: "Production Station",
  pluralDisplayName: "Production Stations",
  description: "A station on the Sarutahiko production line where a specific assembly operation is performed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    stationName: str(),
    cycleTimeSec: int(),
    assignedRobotCode: str(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkZoneContainsRobot = defineLink({
  apiName: "zoneContainsRobot",
  one: {
    object: objFactoryZone,
    metadata: {
      apiName: "robots",
      displayName: "robots",
      pluralDisplayName: "robots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyRobot,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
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

export const linkStationProcessesOrder = defineLink({
  apiName: "stationProcessesOrder",
  one: {
    object: objProductionStation,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionOrder,
    metadata: {
      apiName: "station",
      displayName: "station",
      pluralDisplayName: "station",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstructionPhaseCoversZone = defineLink({
  apiName: "constructionPhaseCoversZone",
  one: {
    object: objConstructionOrder,
    metadata: {
      apiName: "zones",
      displayName: "zones",
      pluralDisplayName: "zones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryZone,
    metadata: {
      apiName: "constructionPhase",
      displayName: "constructionPhase",
      pluralDisplayName: "constructionPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClashInvolvesZone = defineLink({
  apiName: "clashInvolvesZone",
  one: {
    object: objEngineeringClash,
    metadata: {
      apiName: "zones",
      displayName: "zones",
      pluralDisplayName: "zones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryZone,
    metadata: {
      apiName: "clash",
      displayName: "clash",
      pluralDisplayName: "clash",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAssemblyRobot = defineCreateObjectAction({
  objectType: objAssemblyRobot,
  apiName: "register-assembly-robot",
  displayName: "Register Assembly Robot",
  description: "Registers a new robot into the Sarutahiko plant roster with payload capacity and operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotCode: reqStr(),
    robotName: reqStr(),
    robotType: reqStr(),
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
  description: "Creates a new production order for a Sarutahiko Class-8 cargo truck with chassis and cab specifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    truckVin: reqStr(),
    chassisSpec: reqStr(),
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
  description: "Marks a 4D construction-sequence phase as started or completed, updating actual timestamps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sequenceIndex: reqInt(),
    phaseName: reqStr(),
    plannedStartDate: reqTs(),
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
  description: "Records a newly detected spatial clash between building elements with severity and element references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clashId: reqStr(),
    clashType: reqStr(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionFactoryZone = defineCreateObjectAction({
  objectType: objFactoryZone,
  apiName: "commission-factory-zone",
  displayName: "Commission Factory Zone",
  description: "Sets a factory zone to operational status and records the commissioning timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneCode: reqStr(),
    zoneName: reqStr(),
    floorAreaSqM: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
