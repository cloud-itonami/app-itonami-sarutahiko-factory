<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sarutahiko-factory — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sarutahiko-factory-v1`
- **Display Name**: Sarutahiko Factory Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sarutahikoFactoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sarutahikoFactoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FactoryZone` (PK: `entityId`) — A physical zone or building within the Sarutahiko assembly plant, including MEP and site layout data.
- `ConstructionOrder` (PK: `entityId`) — A 4D-BIM construction sequence order governing the phased build-out of factory zones.
- `ProductionOrder` (PK: `entityId`) — An order to produce a specific quantity of Sarutahiko Class-8 cargo trucks on the assembly line.
- `AssemblyRobot` (PK: `entityId`) — A robot in the factory roster, including the 積込ロボット (finished-truck loading robot) and other assembly units.
- `EngineeringClash` (PK: `entityId`) — A recorded clash between construction elements or MEP systems detected during the 4D construction sequence.
- `ProductionStation` (PK: `entityId`) — A station along the Sarutahiko truck assembly production line with schedule and capacity data.
