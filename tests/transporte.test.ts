import { test } from "node:test";
import assert from "node:assert/strict";
import { simulate, presets, ErroTransporte } from "../src/transporte.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const BASE = {
  frequencyPerHour: 6, fare: 4.5, fleetVehicles: 12, vehicleCapacity: 80,
  baseDemandPerHour: 420, referenceFare: 4.5, referenceFrequency: 6,
  operatingCostPerVehicleHour: 180, serviceHoursPerDay: 18, cycleHours: 1.5,
};

test("base scenario: demand=base, capacity, load, wait, money", () => {
  const r = simulate(BASE);
  assert.equal(r.effectiveFrequencyPerHour, 6);
  assert.equal(r.fleetLimited, false);
  assert.equal(r.demandPerHour, 420);
  assert.equal(r.capacityPerHour, 480);
  assert.equal(r.servedPerHour, 420);
  assert.equal(r.unservedPerHour, 0);
  assert.equal(r.loadFactor, 0.875);
  assert.equal(r.averageWaitMinutes, 5);
  assert.equal(r.headwayMinutes, 10);
  assert.equal(r.vehiclesInUse, 9);
  assert.equal(r.revenuePerDay, 34020);
  assert.equal(r.costPerDay, 29160);
  assert.equal(r.balancePerDay, 4860);
  assert.equal(r.subsidyNeededPerDay, 0);
  assert.equal(r.verdict, "crowded");
  assert.deepEqual(r.elasticities, { frequency: 0.45, fare: -0.35 });
});

test("fleet limits effective frequency (fleet/cycle)", () => {
  const r = simulate({ ...BASE, frequencyPerHour: 12 }); // fleet 12 / 1.5 = 8
  assert.equal(r.effectiveFrequencyPerHour, 8);
  assert.equal(r.fleetLimited, true);
  assert.equal(r.vehiclesInUse, 12);
  assert.ok(r.recommendations.includes("add_vehicles_or_shorten_cycle"));
});

test("elasticities: more frequency raises demand, higher fare lowers it", () => {
  const more = simulate({ ...BASE, frequencyPerHour: 9, fleetVehicles: 15 });
  assert.ok(more.demandPerHour > 420 && more.demandPerHour < 560);
  assert.ok(Math.abs(more.demandPerHour - 420 * 1.5 ** 0.45) < 0.2);
  const pricey = simulate({ ...BASE, fare: 9 });
  assert.ok(pricey.demandPerHour < 420);
  assert.ok(Math.abs(pricey.demandPerHour - 420 * 2 ** -0.35) < 0.2);
  const cheap = simulate({ ...BASE, fare: 3 });
  assert.ok(cheap.demandPerHour > 480); // overflows capacity
  assert.equal(cheap.servedPerHour, 480);
  assert.ok(cheap.unservedPerHour > 0);
  assert.equal(cheap.verdict, "overcrowded");
});

test("free fare is clamped, not infinite; deficit becomes subsidy", () => {
  const r = simulate({ ...BASE, fare: 0 });
  assert.ok(Number.isFinite(r.demandPerHour));
  assert.ok(Math.abs(r.demandPerHour - 420 * 0.2 ** -0.35) < 0.5);
  assert.equal(r.revenuePerDay, 0);
  assert.equal(r.subsidyNeededPerDay, r.costPerDay);
  assert.ok(r.recommendations.includes("plan_subsidy_or_review_costs"));
});

test("validation is strong", () => {
  for (const bad of [
    null, [], "x", {},
    { ...BASE, frequencyPerHour: 0 }, { ...BASE, fare: -1 },
    { ...BASE, fleetVehicles: 2.5 }, { ...BASE, vehicleCapacity: 0 },
    { ...BASE, serviceHoursPerDay: 25 }, { ...BASE, cycleHours: 0 },
    { ...BASE, referenceFare: 0 }, { ...BASE, baseDemandPerHour: NaN },
    { ...BASE, extra: 1 }, { ...BASE, name: "" },
  ]) assert.throws(() => simulate(bad), ErroTransporte, JSON.stringify(bad));
});

test("presets: 4 comparable, deterministic, trilingual labels", () => {
  const a = presets(), b = presets();
  assert.deepEqual(a, b);
  assert.deepEqual(a.map((p) => p.id),
    ["base", "more_frequency", "lower_fare", "larger_fleet"]);
  for (const p of a) for (const l of ["en", "pt", "es"] as const)
    assert.ok(p.label[l].length > 0);
  const byId = Object.fromEntries(a.map((p) => [p.id, p.result]));
  assert.ok(byId.more_frequency.demandPerHour > byId.base.demandPerHour);
  assert.ok(byId.more_frequency.averageWaitMinutes < byId.base.averageWaitMinutes);
  assert.ok(byId.lower_fare.loadFactor > 1);
  assert.ok(byId.larger_fleet.capacityPerHour > byId.base.capacityPerHour);
});

test("demo is deterministic, fictional, dated; report in 3 languages", () => {
  const d = executarDemo();
  assert.equal(d.date, "2026-12-17");
  assert.equal(d.fictional, true);
  assert.equal(d.presets.length, 4);
  assert.match(relatorioDemo(d, "en"), /Public Transport Lab/);
  assert.match(relatorioDemo(d, "pt"), /Laboratório de Transporte Público/);
  assert.match(relatorioDemo(d, "es"), /Laboratorio de Transporte Público/);
});

test("grafico is deterministic SVG with demand vs capacity", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.match(svg, /^<svg /);
  assert.match(svg, /Demand vs capacity/);
  assert.match(svg, /#b18cff/);
});
