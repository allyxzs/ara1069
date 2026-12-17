// main.ts — CLI of ARA 1069 Public Transport Lab.
//   bin/ara1069 demo [--json] [--lang en|pt|es]
//   bin/ara1069 simulate exemplo/cenario.json [--json] [--lang en|pt|es]
//   bin/ara1069 grafico [file.svg]
//   bin/ara1069 serve [--porta 10690]
//   bin/ara1069 --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { simulate, ErroTransporte } from "./transporte.ts";
import { executarDemo, relatorioDemo, relatorioSimulacao, type Lang } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1069 · Public Transport Lab ${VERSAO}
A scenario bench for public transport — local and private.

Simulates frequency, fare and fleet experiments with assumed,
documented elasticities (frequency +0.45, fare -0.35): effective
frequency limited by fleet/cycle, demand, capacity, crowding,
average wait, revenue, cost and balance/subsidy per day.
Educational simulation only — not an official forecast, and no
substitute for a demand study by the operator or public authority.

Usage:
  ./bin/ara1069 demo [--lang en|pt|es]        offline demo (4 fictional presets)
  ./bin/ara1069 demo --json                   the same demo as JSON
  ./bin/ara1069 simulate exemplo/cenario.json simulate a scenario JSON file
  ./bin/ara1069 simulate file.json --json     full simulation as JSON
  ./bin/ara1069 grafico [out.svg]             deterministic demand-vs-capacity chart
  ./bin/ara1069 serve                         lab at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1069 --version                     version

Scenario JSON fields: frequencyPerHour, fare, fleetVehicles,
vehicleCapacity, baseDemandPerHour, referenceFare,
referenceFrequency, operatingCostPerVehicleHour,
serviceHoursPerDay, cycleHours (optional: name).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}
function langDe(args: string[]): Lang {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroTransporte("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1069 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, langDe(rest)).trimEnd());
    } else if (cmd === "simulate" || cmd === "simular") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroTransporte("usage: ara1069 simulate <cenario.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroTransporte(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const result = simulate(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(result, null, 2)
        : relatorioSimulacao(result, langDe(rest)).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroTransporte("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
