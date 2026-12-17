// demo.ts — deterministic offline demo: 4 comparable fictional presets.
// Fixed reference date 2026-12-17; no network, no randomness.
import { presets, type Preset, type Simulation } from "./transporte.ts";

export const DEMO_DATE = "2026-12-17";
export type Lang = "en" | "pt" | "es";

export interface Demo {
  agente: string;
  date: string;
  fictional: true;
  elasticities: { frequency: number; fare: number };
  presets: Preset[];
}

export function executarDemo(): Demo {
  const list = presets();
  return {
    agente: "ara1069",
    date: DEMO_DATE,
    fictional: true,
    elasticities: list[0].result.elasticities,
    presets: list,
  };
}

const TEXT = {
  en: {
    title: "ARA 1069 · Public Transport Lab — demo (fictional presets, 2026-12-17)",
    note: "Educational simulation with assumed elasticities (frequency +0.45, fare -0.35). Not an official forecast.",
    cols: ["preset", "freq/h", "fare", "fleet", "demand/h", "capacity/h", "load", "wait min", "revenue/day", "cost/day", "balance/day", "verdict"],
    sim: "simulation",
  },
  pt: {
    title: "ARA 1069 · Laboratório de Transporte Público — demo (presets fictícios, 2026-12-17)",
    note: "Simulação educacional com elasticidades assumidas (frequência +0,45, tarifa -0,35). Não é previsão oficial.",
    cols: ["preset", "freq/h", "tarifa", "frota", "demanda/h", "capacidade/h", "lotação", "espera min", "receita/dia", "custo/dia", "saldo/dia", "veredito"],
    sim: "simulação",
  },
  es: {
    title: "ARA 1069 · Laboratorio de Transporte Público — demo (presets ficticios, 2026-12-17)",
    note: "Simulación educativa con elasticidades supuestas (frecuencia +0,45, tarifa -0,35). No es un pronóstico oficial.",
    cols: ["preset", "frec/h", "tarifa", "flota", "demanda/h", "capacidad/h", "ocupación", "espera min", "ingresos/día", "costo/día", "saldo/día", "veredicto"],
    sim: "simulación",
  },
} as const;

function row(cells: Array<string | number>): string {
  return cells.map((c) => String(c).padStart(11)).join(" ");
}

export function relatorioDemo(demo: Demo, lang: Lang = "en"): string {
  const t = TEXT[lang];
  const lines = [t.title, t.note, "", row(t.cols as unknown as string[])];
  for (const p of demo.presets) {
    const r = p.result, s = p.scenario;
    lines.push(row([
      p.label[lang], r.effectiveFrequencyPerHour, s.fare.toFixed(2), s.fleetVehicles,
      r.demandPerHour, r.capacityPerHour, r.loadFactor, r.averageWaitMinutes,
      r.revenuePerDay, r.costPerDay, r.balancePerDay, r.verdict,
    ]));
  }
  return lines.join("\n") + "\n";
}

export function relatorioSimulacao(r: Simulation, lang: Lang = "en"): string {
  const t = TEXT[lang];
  const s = r.scenario;
  return [
    `ARA 1069 · ${t.sim}${s.name ? `: ${s.name}` : ""}`,
    t.note,
    `effectiveFrequencyPerHour=${r.effectiveFrequencyPerHour} fleetLimited=${r.fleetLimited}`,
    `demandPerHour=${r.demandPerHour} capacityPerHour=${r.capacityPerHour} servedPerHour=${r.servedPerHour} unservedPerHour=${r.unservedPerHour}`,
    `loadFactor=${r.loadFactor} averageWaitMinutes=${r.averageWaitMinutes} vehiclesInUse=${r.vehiclesInUse}`,
    `revenuePerDay=${r.revenuePerDay} costPerDay=${r.costPerDay} balancePerDay=${r.balancePerDay} subsidyNeededPerDay=${r.subsidyNeededPerDay}`,
    `verdict=${r.verdict} recommendations=${r.recommendations.join(",")}`,
  ].join("\n") + "\n";
}
