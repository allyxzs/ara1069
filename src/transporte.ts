// transporte.ts — core of ARA 1069 Public Transport Lab.
// Educational scenario simulator with assumed, documented elasticities.
// It is NOT an official forecast and does not replace a demand study by
// the operator or the responsible public authority.
//
// Model (all rates per hour unless stated):
//   effectiveFrequency = min(frequencyPerHour, fleetVehicles / cycleHours)
//   demand = baseDemandPerHour
//            * clamp(effectiveFrequency / referenceFrequency, 0.2, 4) ^ 0.45
//            * clamp(fare / referenceFare, 0.2, 5) ^ -0.35
//   capacity = effectiveFrequency * vehicleCapacity
//   served = min(demand, capacity);  loadFactor = demand / capacity
//   averageWaitMinutes = 30 / effectiveFrequency  (half the headway)
//   vehiclesInUse = ceil(effectiveFrequency * cycleHours), capped by fleet
//   revenuePerDay = served * fare * serviceHoursPerDay
//   costPerDay = vehiclesInUse * operatingCostPerVehicleHour * serviceHoursPerDay
// The ratio clamps keep extreme inputs from exploding the elasticities;
// a free fare (0) therefore behaves like a fare ratio of 0.2, not infinity.

export class ErroTransporte extends Error {}

export const FREQUENCY_ELASTICITY = 0.45;
export const FARE_ELASTICITY = -0.35;

export interface Scenario {
  name?: string;
  frequencyPerHour: number;
  fare: number;
  fleetVehicles: number;
  vehicleCapacity: number;
  baseDemandPerHour: number;
  referenceFare: number;
  referenceFrequency: number;
  operatingCostPerVehicleHour: number;
  serviceHoursPerDay: number;
  cycleHours: number;
}

export interface Simulation {
  scenario: Scenario;
  effectiveFrequencyPerHour: number;
  fleetLimited: boolean;
  headwayMinutes: number;
  averageWaitMinutes: number;
  demandPerHour: number;
  capacityPerHour: number;
  servedPerHour: number;
  unservedPerHour: number;
  loadFactor: number;
  occupancy: number;
  vehiclesInUse: number;
  revenuePerDay: number;
  costPerDay: number;
  balancePerDay: number;
  subsidyNeededPerDay: number;
  costRecoveryRatio: number | null;
  verdict: string;
  recommendations: string[];
  elasticities: { frequency: number; fare: number };
}

const FIELDS: Array<[keyof Scenario, number, number, boolean]> = [
  // field, min (exclusive if minExclusive), max, integer?
  ["frequencyPerHour", 0, 120, false],
  ["fare", 0, 1000, false],
  ["fleetVehicles", 0, 10000, true],
  ["vehicleCapacity", 0, 1000, true],
  ["baseDemandPerHour", 0, 1_000_000, false],
  ["referenceFare", 0, 1000, false],
  ["referenceFrequency", 0, 120, false],
  ["operatingCostPerVehicleHour", 0, 1_000_000, false],
  ["serviceHoursPerDay", 0, 24, false],
  ["cycleHours", 0, 24, false],
];
// Fields that may be exactly zero.
const ZERO_OK = new Set(["fare", "operatingCostPerVehicleHour"]);

function round(n: number, places = 2): number {
  const f = 10 ** places;
  return Math.round(n * f) / f;
}
function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}

export function validateScenario(input: unknown): Scenario {
  if (typeof input !== "object" || input === null || Array.isArray(input))
    throw new ErroTransporte("scenario must be a JSON object");
  const obj = input as Record<string, unknown>;
  const allowed = new Set<string>([...FIELDS.map(([f]) => f), "name"]);
  for (const key of Object.keys(obj))
    if (!allowed.has(key)) throw new ErroTransporte(`unknown field: ${key}`);
  const out: Record<string, unknown> = {};
  if (obj.name !== undefined) {
    if (typeof obj.name !== "string" || obj.name.trim().length === 0 || obj.name.length > 120)
      throw new ErroTransporte("name must be a non-empty string up to 120 characters");
    out.name = obj.name.trim();
  }
  for (const [field, min, max, integer] of FIELDS) {
    const v = obj[field];
    if (typeof v !== "number" || !Number.isFinite(v))
      throw new ErroTransporte(`${field} must be a finite number`);
    if (integer && !Number.isInteger(v))
      throw new ErroTransporte(`${field} must be an integer`);
    const belowMin = ZERO_OK.has(field) ? v < min : v <= min;
    if (belowMin || v > max)
      throw new ErroTransporte(
        `${field} must be ${ZERO_OK.has(field) ? ">=" : ">"} ${min} and <= ${max}`);
    out[field] = v;
  }
  return out as unknown as Scenario;
}

export function simulate(input: unknown): Simulation {
  const s = validateScenario(input);
  const maxByFleet = s.fleetVehicles / s.cycleHours;
  const eff = Math.min(s.frequencyPerHour, maxByFleet);
  const fleetLimited = eff < s.frequencyPerHour - 1e-9;
  const freqFactor = clamp(eff / s.referenceFrequency, 0.2, 4) ** FREQUENCY_ELASTICITY;
  const fareFactor = clamp(s.fare / s.referenceFare, 0.2, 5) ** FARE_ELASTICITY;
  const demand = s.baseDemandPerHour * freqFactor * fareFactor;
  const capacity = eff * s.vehicleCapacity;
  const served = Math.min(demand, capacity);
  const load = demand / capacity;
  const wait = 30 / eff;
  const vehiclesInUse = Math.min(s.fleetVehicles, Math.ceil(eff * s.cycleHours - 1e-9));
  const revenue = served * s.fare * s.serviceHoursPerDay;
  const cost = vehiclesInUse * s.operatingCostPerVehicleHour * s.serviceHoursPerDay;
  const balance = revenue - cost;

  const verdict =
    load > 1 ? "overcrowded" :
    load > 0.85 ? "crowded" :
    load >= 0.5 ? "balanced" : "underused";

  const recommendations: string[] = [];
  if (fleetLimited) recommendations.push("add_vehicles_or_shorten_cycle");
  if (load > 1) recommendations.push("add_frequency_or_capacity");
  else if (load > 0.85) recommendations.push("watch_peak_crowding");
  if (wait > 15) recommendations.push("reduce_wait_with_frequency");
  if (balance < 0) recommendations.push("plan_subsidy_or_review_costs");
  if (load < 0.5 && balance < 0) recommendations.push("review_frequency_or_vehicle_size");
  if (verdict === "balanced" && balance >= 0) recommendations.push("protect_current_service");
  if (recommendations.length === 0) recommendations.push("monitor_demand");

  return {
    scenario: s,
    effectiveFrequencyPerHour: round(eff, 4),
    fleetLimited,
    headwayMinutes: round(60 / eff),
    averageWaitMinutes: round(wait),
    demandPerHour: round(demand, 1),
    capacityPerHour: round(capacity, 1),
    servedPerHour: round(served, 1),
    unservedPerHour: round(demand - served, 1),
    loadFactor: round(load, 4),
    occupancy: round(Math.min(load, 1), 4),
    vehiclesInUse,
    revenuePerDay: round(revenue),
    costPerDay: round(cost),
    balancePerDay: round(balance),
    subsidyNeededPerDay: round(Math.max(0, -balance)),
    costRecoveryRatio: cost > 0 ? round(revenue / cost, 4) : null,
    verdict,
    recommendations,
    elasticities: { frequency: FREQUENCY_ELASTICITY, fare: FARE_ELASTICITY },
  };
}

export interface Preset {
  id: string;
  label: { en: string; pt: string; es: string };
  scenario: Scenario;
  result: Simulation;
}

const BASE: Scenario = {
  name: "Base",
  frequencyPerHour: 6, fare: 4.5, fleetVehicles: 12, vehicleCapacity: 80,
  baseDemandPerHour: 420, referenceFare: 4.5, referenceFrequency: 6,
  operatingCostPerVehicleHour: 180, serviceHoursPerDay: 18, cycleHours: 1.5,
};

export const PRESET_SCENARIOS: Array<Omit<Preset, "result">> = [
  { id: "base", label: { en: "Base", pt: "Base", es: "Base" },
    scenario: { ...BASE } },
  { id: "more_frequency",
    label: { en: "More frequency", pt: "Mais frequência", es: "Más frecuencia" },
    scenario: { ...BASE, name: "More frequency", frequencyPerHour: 9, fleetVehicles: 15 } },
  { id: "lower_fare",
    label: { en: "Lower fare", pt: "Tarifa menor", es: "Tarifa menor" },
    scenario: { ...BASE, name: "Lower fare", fare: 3.0 } },
  { id: "larger_fleet",
    label: { en: "Larger fleet", pt: "Frota maior", es: "Flota mayor" },
    scenario: { ...BASE, name: "Larger fleet", frequencyPerHour: 8, fleetVehicles: 20 } },
];

export function presets(): Preset[] {
  return PRESET_SCENARIOS.map((p) => ({ ...p, result: simulate(p.scenario) }));
}
