// Domain requests for osdk/domain-bridge.test.mts (AWAI-4489 W1). Keys are the EDN keys the
// kotoba.sarutahiko-factory namespaces read. Every request is checked against the repo's own
// reference plant in resources/kotoba/sarutahiko-factory/ (zones zone_assembly/zone_paint,
// cells cell_1/cell_2, loaders loader_1/loader_2, robots robot:crane/rigger/integrator).
import type { ActionApiName } from "./constants.mts";

const steps = [
  { "step/seq": 1, "step/id": "step:site-prep", "step/robot": "robot:crane", "step/duration-d": 5, "step/reveals": ["ground", "floor", "wall_n"] },
  { "step/seq": 2, "step/id": "step:cells", "step/robot": "robot:integrator", "step/duration-d": 4, "step/reveals": ["cell_1", "loader_1"] },
];
const stations = [
  { "station/seq": 1, "station/id": "st:receive", "station/op": "receive", "station/cell": "" },
  { "station/seq": 2, "station/id": "st:frame-weld", "station/op": "frame-weld", "station/cell": "cell_1" },
  { "station/seq": 3, "station/id": "st:ship", "station/op": "ship", "station/cell": "loader_1" },
];
const clash = { "clash/id": "clash_9", "clash/kind": "hard", "clash/systems": ["electrical", "structure"], "clash/x": 20, "clash/y": 24, "clash/z": 8.4 };

export const DOMAIN_PERMIT_CASES: Partial<Record<ActionApiName, unknown>> = {
  "advance-construction-phase": { steps },
  "initiate-production-order": { stations },
  "commission-factory-zone": { "zone-id": "zone_assembly" },
  "register-assembly-robot": { "robot-id": "robot:rigger" },
  "log-engineering-clash": { clash },
};

export const DOMAIN_DENY_CASES: Partial<Record<ActionApiName, ReadonlyArray<{ rule: string; request: unknown }>>> = {
  "advance-construction-phase": [
    { rule: "seq-not-contiguous", request: { steps: [steps[0], { ...steps[1], "step/seq": 4 }] } },
    { rule: "reveal-unresolved", request: { steps: [steps[0], { ...steps[1], "step/reveals": ["cell_9"] }] } },
    { rule: "robot-unresolved", request: { steps: [steps[0], { ...steps[1], "step/robot": "" }] } },
    { rule: "empty-order", request: { steps: [] } },
  ],
  "initiate-production-order": [
    { rule: "seq-not-contiguous", request: { stations: [stations[1], stations[0], stations[2]] } },
    { rule: "cell-unresolved", request: { stations: [stations[0], { ...stations[1], "station/cell": "cell_9" }, stations[2]] } },
  ],
  "commission-factory-zone": [{ rule: "unknown-zone", request: { "zone-id": "zone_ghost" } }],
  "register-assembly-robot": [{ rule: "unknown-robot", request: { "robot-id": "robot:ghost" } }],
  "log-engineering-clash": [
    { rule: "clash-invalid", request: { clash: { ...clash, "clash/y": "24" } } },
    { rule: "clash-kind-unknown", request: { clash: { ...clash, "clash/kind": "soft" } } },
  ],
};

/** No sarutahiko-factory predicate escalates; every route is permit or deny. */
export const DOMAIN_ESCALATE_CASES: Partial<Record<ActionApiName, unknown>> = {};
