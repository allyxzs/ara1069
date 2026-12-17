import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";

const SCENARIO = {
  frequencyPerHour: 6, fare: 4.5, fleetVehicles: 12, vehicleCapacity: 80,
  baseDemandPerHour: 420, referenceFare: 4.5, referenceFrequency: 6,
  operatingCostPerVehicleHour: 180, serviceHoursPerDay: 18, cycleHours: 1.5,
};

test("API: health, demo presets, simulate, errors, page", async (t) => {
  assert.equal(PORTA_PADRAO, 10690);
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  t.after(() => server.close());
  const port = (server.address() as { port: number }).port;
  const base = `http://127.0.0.1:${port}`;

  const health = await (await fetch(`${base}/api/health`)).json();
  assert.deepEqual(health, { ok: true, agente: "ara1069", porta: 10690 });

  const demo = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(demo.presets.length, 4);
  assert.equal(demo.date, "2026-12-17");

  const sim = await (await fetch(`${base}/api/simulate`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify(SCENARIO),
  })).json();
  assert.equal(sim.demandPerHour, 420);
  assert.equal(sim.loadFactor, 0.875);

  const bad = await fetch(`${base}/api/simulate`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...SCENARIO, fare: -1 }),
  });
  assert.equal(bad.status, 400);

  const page = await (await fetch(`${base}/`)).text();
  assert.match(page, /ARA 1069/);
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
